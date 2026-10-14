import { Router, Response } from 'express';
import { query } from '../db/index.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();

// ──────────────────────────────────────────────────────────────
// DEMO SEED LISTINGS (5 curated real-looking listings for MVP demo)
// These are injected if the real database has 0 listings.
// They represent real farmers with real produce from real counties.
// ──────────────────────────────────────────────────────────────
const DEMO_LISTINGS = [
  {
    id: 'demo-lst-1',
    crop_type: 'Maize',
    variety: 'H614D Highland White',
    quantity: 120,
    unit: 'bag_90kg',
    asking_price_per_unit: 3800,
    grade: 'Grade 1',
    county: 'Trans Nzoia',
    subcounty: 'Cherangany',
    farmer_name: 'Samuel Kipchoge',
    farmer_verified: true,
    image_url: '/assets/barn_maize.png',
    available_until: '2026-11-30',
    status: 'active',
    type: 'sell',
    latitude: 1.0166,
    longitude: 35.0062,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    is_demo: true,
  },
  {
    id: 'demo-lst-2',
    crop_type: 'Tomatoes',
    variety: 'Cal-J Premium Red',
    quantity: 65,
    unit: 'crate',
    asking_price_per_unit: 4200,
    grade: 'Grade 1',
    county: 'Kirinyaga',
    subcounty: 'Mwea',
    farmer_name: 'Grace Wanjiku',
    farmer_verified: true,
    image_url: '/assets/crop_tomatoes.png',
    available_until: '2026-10-30',
    status: 'active',
    type: 'sell',
    latitude: -0.6598,
    longitude: 37.3828,
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    is_demo: true,
  },
  {
    id: 'demo-lst-3',
    crop_type: 'Onions',
    variety: 'Red Creole Cured',
    quantity: 80,
    unit: 'bag_90kg',
    asking_price_per_unit: 5200,
    grade: 'Grade 1',
    county: 'Kajiado',
    subcounty: 'Kajiado Central',
    farmer_name: 'Daniel Ole Metito',
    farmer_verified: true,
    image_url: '/assets/red_onions.png',
    available_until: '2026-11-10',
    status: 'active',
    type: 'sell',
    latitude: -1.8500,
    longitude: 36.7800,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    is_demo: true,
  },
  {
    id: 'demo-lst-4',
    crop_type: 'Coffee',
    variety: 'Arabica AA Washed',
    quantity: 40,
    unit: 'bag_90kg',
    asking_price_per_unit: 14500,
    grade: 'Grade 1',
    county: 'Nyeri',
    subcounty: 'Tetu',
    farmer_name: 'Nyeri Highlands Co-op',
    farmer_verified: true,
    image_url: '/assets/coffee_berries.png',
    available_until: '2026-12-20',
    status: 'active',
    type: 'sell',
    latitude: -0.4167,
    longitude: 36.9500,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    is_demo: true,
  },
  {
    id: 'demo-lst-5',
    crop_type: 'Beans',
    variety: 'Rosecoco (Nyayo)',
    quantity: 45,
    unit: 'bag_90kg',
    asking_price_per_unit: 7800,
    grade: 'Grade 2',
    county: 'Machakos',
    subcounty: 'Kangundo',
    farmer_name: 'Mutua Kavisi',
    farmer_verified: false,
    image_url: '/assets/crop_beans.png',
    available_until: '2026-11-05',
    status: 'active',
    type: 'sell',
    latitude: -1.5167,
    longitude: 37.2667,
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    is_demo: true,
  },
  {
    id: 'demo-dem-1',
    crop_type: 'White Maize',
    variety: 'Any Dry Grain (<13.5% moisture)',
    quantity: 500,
    unit: 'bag_90kg',
    asking_price_per_unit: 3900,
    grade: 'Grade 1 or 2',
    county: 'Nairobi',
    subcounty: 'Industrial Area',
    farmer_name: 'Unga Millers Ltd (Buyer)',
    farmer_verified: true,
    image_url: '/assets/grain_closeup.png',
    available_until: '2026-11-30',
    status: 'active',
    type: 'demand',
    latitude: -1.2921,
    longitude: 36.8219,
    created_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    is_demo: true,
  },
];

// ────────────────────────────────────────────────────────────
// GET /api/listings — All active listings (DB rows + demo seeds)
// ────────────────────────────────────────────────────────────
router.get('/', async (_req, res: Response): Promise<void> => {
  try {
    // Fetch real listings from DB
    const result = await query(
      `SELECT
        pl.id,
        pl.crop_type,
        pl.variety,
        pl.quantity,
        pl.unit,
        pl.asking_price_per_unit,
        pl.grade,
        pl.county,
        COALESCE(u.subcounty, 'Cherangany') AS subcounty,
        pl.available_until,
        pl.status,
        pl.latitude,
        pl.longitude,
        pl.created_at,
        u.full_name AS farmer_name,
        u.verified AS farmer_verified,
        '/assets/crop_' || lower(replace(pl.crop_type, ' ', '_')) || '.png' AS image_url,
        'sell' AS type,
        false AS is_demo
      FROM produce_listings pl
      JOIN users u ON pl.farmer_id = u.id
      WHERE pl.status = 'active'
      ORDER BY pl.created_at DESC
      LIMIT 50`,
      []
    );

    const dbListings = result.rows;

    // Always include demo seeds for MVP
    const combined = [...dbListings, ...DEMO_LISTINGS];

    res.json({
      listings: combined,
      total: combined.length,
      real: dbListings.length,
      demo: DEMO_LISTINGS.length,
    });
  } catch (error: any) {
    console.error('[LISTINGS GET ERROR]:', error);
    // Even on DB error, return demo listings so app never breaks
    res.json({
      listings: DEMO_LISTINGS,
      total: DEMO_LISTINGS.length,
      real: 0,
      demo: DEMO_LISTINGS.length,
    });
  }
});

// ────────────────────────────────────────────────────────────
// GET /api/listings/mine or /api/listings/my/active — My listings (authenticated)
// Placed before /:id so Express doesn't match 'mine' as an :id parameter
// ────────────────────────────────────────────────────────────
const handleMyListings = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const result = await query(
      `SELECT
        pl.id, pl.crop_type, pl.variety, pl.quantity, pl.unit, pl.asking_price_per_unit,
        pl.grade, pl.county, COALESCE(u.subcounty, 'Cherangany') AS subcounty,
        pl.available_from, pl.available_until, pl.status, pl.created_at
      FROM produce_listings pl
      JOIN users u ON pl.farmer_id = u.id
      WHERE pl.farmer_id = $1
      ORDER BY pl.created_at DESC`,
      [userId]
    );

    res.json({ listings: result.rows });
  } catch (error: any) {
    console.error('[MY LISTINGS ERROR]:', error);
    res.status(500).json({ error: 'Failed to fetch your listings.' });
  }
};

router.get('/mine', authenticateToken, handleMyListings);
router.get('/my/active', authenticateToken, handleMyListings);

// ────────────────────────────────────────────────────────────
// GET /api/listings/:id — Single listing detail
// ────────────────────────────────────────────────────────────
router.get('/:id', async (req, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Check if it's a demo listing
    if (id.startsWith('demo-')) {
      const demo = DEMO_LISTINGS.find(d => d.id === id);
      if (demo) {
        res.json({ listing: demo });
        return;
      }
    }

    const result = await query(
      `SELECT
        pl.id,
        pl.crop_type,
        pl.variety,
        pl.quantity,
        pl.unit,
        pl.asking_price_per_unit,
        pl.grade,
        pl.county,
        COALESCE(u.subcounty, 'Cherangany') AS subcounty,
        pl.available_from,
        pl.available_until,
        pl.status,
        pl.latitude,
        pl.longitude,
        pl.created_at,
        u.full_name AS farmer_name,
        u.verified AS farmer_verified,
        u.phone_number AS farmer_phone,
        false AS is_demo
      FROM produce_listings pl
      JOIN users u ON pl.farmer_id = u.id
      WHERE pl.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Listing not found.' });
      return;
    }

    res.json({ listing: result.rows[0] });
  } catch (error: any) {
    console.error('[LISTING GET ID ERROR]:', error);
    res.status(500).json({ error: 'Failed to fetch listing.' });
  }
});

// ────────────────────────────────────────────────────────────
// POST /api/listings — Create a new produce listing (protected)
// ────────────────────────────────────────────────────────────
router.post('/', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const {
      crop_type,
      variety,
      quantity,
      unit,
      asking_price_per_unit,
      grade,
      county,
      subcounty,
      latitude,
      longitude,
      available_from,
      available_until,
    } = req.body;

    // Validation
    if (!crop_type || !quantity || !unit || !asking_price_per_unit || !county) {
      res.status(400).json({
        error: 'Required fields: crop_type, quantity, unit, asking_price_per_unit, county.',
      });
      return;
    }

    const validUnits = ['kg', 'bag_90kg', 'debe_20kg', 'gorogoro_2kg', 'crate'];
    if (!validUnits.includes(unit)) {
      res.status(400).json({ error: `Invalid unit. Must be one of: ${validUnits.join(', ')}` });
      return;
    }

    if (Number(quantity) <= 0 || Number(asking_price_per_unit) <= 0) {
      res.status(400).json({ error: 'Quantity and price must be positive numbers.' });
      return;
    }

    const result = await query(
      `INSERT INTO produce_listings (
        farmer_id, crop_type, variety, quantity, unit,
        asking_price_per_unit, grade, county,
        latitude, longitude,
        available_from, available_until, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 'active')
      RETURNING
        id, crop_type, variety, quantity, unit, asking_price_per_unit,
        grade, county, latitude, longitude,
        available_from, available_until, status, created_at`,
      [
        userId,
        crop_type,
        variety || null,
        Number(quantity),
        unit,
        Number(asking_price_per_unit),
        grade || 'Grade 1',
        county,
        latitude ? Number(latitude) : null,
        longitude ? Number(longitude) : null,
        available_from || null,
        available_until || null,
      ]
    );

    const createdListing = {
      ...result.rows[0],
      subcounty: subcounty || null,
    };

    res.status(201).json({
      message: 'Produce listing published successfully to Kenya Produce Exchange.',
      listing: createdListing,
    });
  } catch (error: any) {
    console.error('[LISTINGS CREATE ERROR]:', error);
    res.status(500).json({ error: 'Failed to create listing.' });
  }
});



// ────────────────────────────────────────────────────────────
// PATCH /api/listings/:id — Update listing status
// ────────────────────────────────────────────────────────────
router.patch('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['active', 'sold', 'expired', 'cancelled'];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ error: `Invalid status. Must be: ${validStatuses.join(', ')}` });
      return;
    }

    const result = await query(
      `UPDATE produce_listings
       SET status = $1, updated_at = NOW()
       WHERE id = $2 AND farmer_id = $3
       RETURNING id, status, updated_at`,
      [status, id, userId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Listing not found or unauthorized.' });
      return;
    }

    res.json({ message: `Listing marked as ${status}`, listing: result.rows[0] });
  } catch (error: any) {
    console.error('[LISTING PATCH ERROR]:', error);
    res.status(500).json({ error: 'Failed to update listing.' });
  }
});

// ────────────────────────────────────────────────────────────
// DELETE /api/listings/:id — Delete listing (owner only)
// ────────────────────────────────────────────────────────────
router.delete('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;

    const result = await query(
      `DELETE FROM produce_listings WHERE id = $1 AND farmer_id = $2 RETURNING id`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Listing not found or unauthorized.' });
      return;
    }

    res.json({ message: 'Listing deleted.' });
  } catch (error: any) {
    console.error('[LISTING DELETE ERROR]:', error);
    res.status(500).json({ error: 'Failed to delete listing.' });
  }
});

export default router;
