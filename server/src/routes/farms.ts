import { Router, Response } from 'express';
import { query } from '../db/index.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/farms/me - Fetch authenticated farmer's real farm data
router.get('/me', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const farmResult = await query(
      'SELECT id, farmer_id, latitude, longitude, size_acres, primary_crops, created_at, updated_at FROM farms WHERE farmer_id = $1',
      [userId]
    );

    if (farmResult.rows.length > 0) {
      res.json({ farm: farmResult.rows[0] });
      return;
    }

    // If no farm record exists yet, fetch user defaults and initialize one
    const userResult = await query(
      'SELECT county, subcounty, latitude, longitude, crops_grown FROM users WHERE id = $1',
      [userId]
    );

    const user = userResult.rows[0];
    const initialLat = user?.latitude || -0.3031;
    const initialLng = user?.longitude || 36.08;
    const initialCrops = user?.crops_grown?.length ? user.crops_grown : ['maize', 'beans'];

    const newFarm = await query(
      `INSERT INTO farms (farmer_id, latitude, longitude, size_acres, primary_crops)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, farmer_id, latitude, longitude, size_acres, primary_crops, created_at, updated_at`,
      [userId, initialLat, initialLng, 3.5, initialCrops]
    );

    res.json({ farm: newFarm.rows[0] });
  } catch (error: any) {
    console.error('[FARMS GET ERROR]:', error);
    res.status(500).json({ error: 'Internal server error fetching farm data.' });
  }
});

// PUT /api/farms/me - Upsert authenticated farmer's real farm data
router.put('/me', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const {
      latitude,
      longitude,
      size_acres,
      primary_crops,
    } = req.body;

    const existingFarm = await query(
      'SELECT id, size_acres, primary_crops, latitude, longitude FROM farms WHERE farmer_id = $1',
      [userId]
    );

    let result;
    if (existingFarm.rows.length > 0) {
      const current = existingFarm.rows[0];
      const updatedLat = latitude !== undefined ? latitude : current.latitude;
      const updatedLng = longitude !== undefined ? longitude : current.longitude;
      const updatedSize = size_acres !== undefined ? Number(size_acres) : current.size_acres;
      const updatedCrops = Array.isArray(primary_crops) ? primary_crops : current.primary_crops;

      result = await query(
        `UPDATE farms
         SET latitude = $1,
             longitude = $2,
             size_acres = $3,
             primary_crops = $4,
             updated_at = NOW()
         WHERE farmer_id = $5
         RETURNING id, farmer_id, latitude, longitude, size_acres, primary_crops, created_at, updated_at`,
        [updatedLat, updatedLng, updatedSize, updatedCrops, userId]
      );
    } else {
      result = await query(
        `INSERT INTO farms (farmer_id, latitude, longitude, size_acres, primary_crops)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, farmer_id, latitude, longitude, size_acres, primary_crops, created_at, updated_at`,
        [userId, latitude || null, longitude || null, size_acres ? Number(size_acres) : 2.5, Array.isArray(primary_crops) ? primary_crops : []]
      );
    }

    res.json({
      message: 'Farm updated successfully',
      farm: result.rows[0],
    });
  } catch (error: any) {
    console.error('[FARMS PUT ERROR]:', error);
    res.status(500).json({ error: 'Internal server error updating farm data.' });
  }
});

export default router;
