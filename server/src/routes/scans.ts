import { Router, Response } from 'express';
import multer from 'multer';
import { query } from '../db/index.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';
import { classifyCropPhoto } from '../services/cropClassifier.js';

const router = Router();

// Memory storage for multer so we can store directly in Neon Postgres as BYTEA
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 15 * 1024 * 1024, // 15MB limit
  },
});

/**
 * BASELINE MODEL REFERENCE:
 * Model: "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification"
 * NOTE: This is a temporary baseline model for plant disease identification.
 * It will be swapped out in a later phase once we fine-tune our own model
 * specifically trained on Kenya agricultural field data and East African pest varieties.
 */
const HF_MODEL_ID = 'linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification';
const HF_API_URL = `https://api-inference.huggingface.co/models/${HF_MODEL_ID}`;

// Helper: Clean up raw label format (e.g. "Tomato___Late_blight" -> "Tomato Late Blight")
function formatDiseaseLabel(label: string): string {
  if (!label) return 'Unknown Foliar Condition';
  return label
    .replace(/___/g, ' - ')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// 1. POST /api/scans/upload - Upload crop photo to Neon Postgres media bucket
router.post('/upload', authenticateToken, upload.single('image'), async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    let buffer: Buffer | null = null;
    let mimeType = 'image/jpeg';

    if (req.file) {
      buffer = req.file.buffer;
      mimeType = req.file.mimetype || 'image/jpeg';
    } else if (req.body?.image_base64) {
      const base64Str = req.body.image_base64;
      const match = base64Str.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (match) {
        mimeType = match[1];
        buffer = Buffer.from(match[2], 'base64');
      } else {
        buffer = Buffer.from(base64Str, 'base64');
      }
    }

    if (!buffer || buffer.length === 0) {
      res.status(400).json({ error: 'No image file or base64 data provided.' });
      return;
    }

    // Insert scan entry into crop_scans in Neon Postgres with initial pending state
    const result = await query(
      `INSERT INTO crop_scans (
        farmer_id, image_url, image_data, mime_type, crop_type, diagnosis, confidence_score, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING id`,
      [
        userId,
        '/api/scans/media/pending', // will update with real ID
        buffer,
        mimeType,
        req.body.crop_type || 'Unknown Crop',
        'Analysis in progress',
        0.0,
        'uncertain',
      ]
    );

    const scanId = result.rows[0].id;
    const mediaUrl = `/api/scans/media/${scanId}`;

    // Update image_url with canonical media endpoint
    await query('UPDATE crop_scans SET image_url = $1 WHERE id = $2', [mediaUrl, scanId]);

    res.status(201).json({
      message: 'Scan photo uploaded successfully to Neon media storage.',
      id: scanId,
      image_url: mediaUrl,
    });
  } catch (error: any) {
    console.error('[SCANS UPLOAD ERROR]:', error);
    res.status(500).json({ error: 'Internal server error uploading image.' });
  }
});

// 2. GET /api/scans/media/:id - Serve real image binary from Neon Postgres
router.get('/media/:id', async (req, res): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query(
      'SELECT image_data, mime_type FROM crop_scans WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0 || !result.rows[0].image_data) {
      res.status(404).send('Image not found.');
      return;
    }

    const { image_data, mime_type } = result.rows[0];
    res.setHeader('Content-Type', mime_type || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(image_data);
  } catch (error: any) {
    console.error('[SCANS MEDIA ERROR]:', error);
    res.status(500).send('Error retrieving media.');
  }
});

// 3. POST /api/scans/diagnose - Real Hugging Face classification with confidence thresholding
router.post('/diagnose', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const { image_url, scan_id, image_base64, crop_type = 'maize' } = req.body;

    // Locate scan record or image buffer
    let targetScanId = scan_id;
    let imageBuffer: Buffer | null = null;

    if (image_base64) {
      const base64Data = image_base64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
      imageBuffer = Buffer.from(base64Data, 'base64');
    } else if (targetScanId) {
      const scanRes = await query(
        'SELECT id, image_data, image_url, crop_type FROM crop_scans WHERE id = $1 AND farmer_id = $2',
        [targetScanId, userId]
      );
      if (scanRes.rows.length > 0) {
        imageBuffer = scanRes.rows[0].image_data;
      }
    } else if (image_url) {
      // Extract ID from /api/scans/media/:id
      const idMatch = image_url.match(/\/api\/scans\/media\/([a-f0-9-]+)/i);
      if (idMatch) {
        targetScanId = idMatch[1];
        const scanRes = await query(
          'SELECT id, image_data, image_url FROM crop_scans WHERE id = $1',
          [targetScanId]
        );
        if (scanRes.rows.length > 0) {
          imageBuffer = scanRes.rows[0].image_data;
        }
      }
    }

    if (!imageBuffer || imageBuffer.length === 0) {
      res.status(400).json({ error: 'No image buffer available for diagnosis.' });
      return;
    }

    const { top, ranked } = await classifyCropPhoto(imageBuffer);
    const topLabel = formatDiseaseLabel(top.label);
    const topScore = top.prob;

    console.log(`[CROP CLASSIFIER INFERENCE] Top-1: ${top.label} (${(top.prob * 100).toFixed(2)}%)`);
    console.log(`[CROP CLASSIFIER INFERENCE] Top-3:`, ranked.slice(0, 3).map(r => `${r.label}: ${(r.prob * 100).toFixed(2)}%`));

    // Business Logic Threshold:
    // > 70% (0.70) => confirmed
    // <= 70% (0.70) => uncertain
    const status = topScore > 0.70 ? 'confirmed' : 'uncertain';

    let finalScan;
    if (targetScanId) {
      const updateRes = await query(
        `UPDATE crop_scans
         SET crop_type = $1,
             diagnosis = $2,
             confidence_score = $3,
             status = $4
         WHERE id = $5
         RETURNING id, farmer_id, image_url, crop_type, diagnosis, confidence_score, status, created_at`,
        [crop_type, topLabel, topScore, status, targetScanId]
      );
      finalScan = updateRes.rows[0];
    } else {
      const insertRes = await query(
        `INSERT INTO crop_scans (
          farmer_id, image_url, crop_type, diagnosis, confidence_score, status
        ) VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, farmer_id, image_url, crop_type, diagnosis, confidence_score, status, created_at`,
        [userId, image_url || '/assets/scan_mln.png', crop_type, topLabel, topScore, status]
      );
      finalScan = insertRes.rows[0];
    }

    res.json({
      message: 'Diagnosis completed.',
      scan: {
        id: finalScan.id,
        image_url: finalScan.image_url,
        crop_type: finalScan.crop_type,
        diagnosis: finalScan.diagnosis,
        confidence_score: finalScan.confidence_score,
        status: finalScan.status,
        created_at: finalScan.created_at,
      },
      predictions: ranked.slice(0, 3),
    });
  } catch (error: any) {
    console.error('[SCANS DIAGNOSE ERROR]:', error);
    res.status(500).json({ error: 'Internal server error during diagnosis.' });
  }
});

// 4. GET /api/scans/history - Fetch authenticated farmer's real scan history from Postgres
router.get('/history', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const result = await query(
      `SELECT id, image_url, crop_type, diagnosis, confidence_score, status, created_at
       FROM crop_scans
       WHERE farmer_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({
      scans: result.rows,
    });
  } catch (error: any) {
    console.error('[SCANS HISTORY ERROR]:', error);
    res.status(500).json({ error: 'Internal server error fetching scan history.' });
  }
});

// 5. GET /api/scans/:id - Fetch single scan by ID for authenticated farmer
router.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;

    const result = await query(
      `SELECT id, farmer_id, image_url, crop_type, diagnosis, confidence_score, status, created_at
       FROM crop_scans
       WHERE id = $1 AND farmer_id = $2`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Scan not found or unauthorized.' });
      return;
    }

    res.json({ scan: result.rows[0] });
  } catch (error: any) {
    console.error('[SCANS GET ID ERROR]:', error);
    res.status(500).json({ error: 'Internal server error fetching scan.' });
  }
});

// 6. PATCH /api/scans/:id - Update scan status (e.g. "pending_review")
router.patch('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ['confirmed', 'uncertain', 'pending_review'];
    if (!allowedStatuses.includes(status)) {
      res.status(400).json({ error: 'Invalid status. Must be confirmed, uncertain, or pending_review.' });
      return;
    }

    const result = await query(
      `UPDATE crop_scans
       SET status = $1
       WHERE id = $2 AND farmer_id = $3
       RETURNING id, farmer_id, image_url, crop_type, diagnosis, confidence_score, status, created_at`,
      [status, id, userId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Scan not found or unauthorized.' });
      return;
    }

    res.json({
      message: `Scan status updated to ${status}`,
      scan: result.rows[0],
    });
  } catch (error: any) {
    console.error('[SCANS PATCH ERROR]:', error);
    res.status(500).json({ error: 'Internal server error updating scan.' });
  }
});

export default router;

