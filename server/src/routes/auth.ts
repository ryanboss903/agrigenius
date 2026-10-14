import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../db/index.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'agrigenius-jwt-fallback-secret-key-2026';

// 1. POST /api/auth/signup
router.post('/signup', async (req, res): Promise<void> => {
  try {
    const {
      phone_number,
      password,
      full_name,
      county,
      subcounty,
      latitude,
      longitude,
      role = 'farmer',
    } = req.body;

    if (!phone_number || !password) {
      res.status(400).json({ error: 'phone_number and password are required fields.' });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      return;
    }

    const validRoles = ['farmer', 'buyer', 'admin'];
    if (!validRoles.includes(role)) {
      res.status(400).json({ error: 'Invalid role. Must be farmer, buyer, or admin.' });
      return;
    }

    // Check if phone number already exists
    const existing = await query('SELECT id FROM users WHERE phone_number = $1', [phone_number]);
    if (existing.rows.length > 0) {
      res.status(409).json({ error: 'A user with this phone number already exists.' });
      return;
    }

    // Hash password with bcrypt
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    // Insert user into PostgreSQL database
    const insertResult = await query(
      `INSERT INTO users (
        phone_number, password_hash, full_name, county, subcounty, latitude, longitude, role
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING id, phone_number, full_name, county, subcounty, latitude, longitude, crops_grown, onboarding_completed, role, verified, created_at`,
      [
        phone_number,
        password_hash,
        full_name || null,
        county || null,
        subcounty || null,
        latitude || null,
        longitude || null,
        role,
      ]
    );

    const user = insertResult.rows[0];

    // Issue JWT token with user id and role, expiring in 3650 days (essentially permanent for farmers)
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '3650d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user,
    });
  } catch (error: any) {
    console.error('[AUTH SIGNUP ERROR]:', error);
    res.status(500).json({ error: 'Internal server error during registration.' });
  }
});

// 2. POST /api/auth/login
router.post('/login', async (req, res): Promise<void> => {
  try {
    const { phone_number, password } = req.body;

    if (!phone_number || !password) {
      res.status(400).json({ error: 'phone_number and password are required.' });
      return;
    }

    // Lookup user by phone_number
    const result = await query(
      'SELECT id, phone_number, password_hash, full_name, county, subcounty, latitude, longitude, crops_grown, onboarding_completed, role, verified, created_at FROM users WHERE phone_number = $1',
      [phone_number]
    );

    if (result.rows.length === 0) {
      res.status(401).json({ error: 'Invalid phone number or password.' });
      return;
    }

    const userRecord = result.rows[0];

    // Compare bcrypt password hash
    const isValid = await bcrypt.compare(password, userRecord.password_hash);
    if (!isValid) {
      res.status(401).json({ error: 'Invalid phone number or password.' });
      return;
    }

    // Issue JWT token expiring in 3650 days (essentially permanent for farmers)
    const token = jwt.sign(
      { userId: userRecord.id, role: userRecord.role },
      JWT_SECRET,
      { expiresIn: '3650d' }
    );

    // Strip password_hash from response
    const { password_hash, ...user } = userRecord;

    res.json({
      message: 'Login successful',
      token,
      user,
    });
  } catch (error: any) {
    console.error('[AUTH LOGIN ERROR]:', error);
    res.status(500).json({ error: 'Internal server error during login.' });
  }
});

// 3. GET /api/auth/me (returns current user from valid JWT)
router.get('/me', authenticateToken, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const result = await query(
      'SELECT id, phone_number, full_name, county, subcounty, latitude, longitude, crops_grown, onboarding_completed, role, verified, created_at, updated_at FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'User account not found.' });
      return;
    }

    res.json({
      user: result.rows[0],
    });
  } catch (error: any) {
    console.error('[AUTH ME ERROR]:', error);
    res.status(500).json({ error: 'Internal server error fetching user profile.' });
  }
});

export default router;
