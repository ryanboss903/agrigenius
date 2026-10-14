import { Router, Response } from 'express';
import { query } from '../db/index.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();

// PUT /api/users/me - Update authenticated farmer profile
router.put('/me', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const {
      full_name,
      county,
      subcounty,
      latitude,
      longitude,
      crops_grown,
      onboarding_completed,
    } = req.body;

    // Fetch existing user to preserve unset fields
    const current = await query(
      'SELECT id, phone_number, full_name, county, subcounty, latitude, longitude, crops_grown, onboarding_completed, role, verified FROM users WHERE id = $1',
      [userId]
    );

    if (current.rows.length === 0) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    const existing = current.rows[0];

    const updatedFullName = full_name !== undefined ? full_name : existing.full_name;
    const updatedCounty = county !== undefined ? county : existing.county;
    const updatedSubcounty = subcounty !== undefined ? subcounty : existing.subcounty;
    const updatedLatitude = latitude !== undefined ? latitude : existing.latitude;
    const updatedLongitude = longitude !== undefined ? longitude : existing.longitude;
    const updatedCropsGrown = Array.isArray(crops_grown) ? crops_grown : (existing.crops_grown || []);
    const updatedOnboarding = onboarding_completed !== undefined ? Boolean(onboarding_completed) : existing.onboarding_completed;

    const result = await query(
      `UPDATE users
       SET full_name = $1,
           county = $2,
           subcounty = $3,
           latitude = $4,
           longitude = $5,
           crops_grown = $6,
           onboarding_completed = $7,
           updated_at = NOW()
       WHERE id = $8
       RETURNING id, phone_number, full_name, county, subcounty, latitude, longitude, crops_grown, onboarding_completed, role, verified, created_at, updated_at`,
      [
        updatedFullName,
        updatedCounty,
        updatedSubcounty,
        updatedLatitude,
        updatedLongitude,
        updatedCropsGrown,
        updatedOnboarding,
        userId,
      ]
    );

    res.json({
      message: 'User profile updated successfully',
      user: result.rows[0],
    });
  } catch (error: any) {
    console.error('[USERS UPDATE ERROR]:', error);
    res.status(500).json({ error: 'Internal server error updating user profile.' });
  }
});

export default router;
