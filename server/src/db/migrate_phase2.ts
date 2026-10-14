import { pool } from './index.js';

export async function migratePhase2() {
  console.log('--- Starting Phase 2 Database Migrations ---');
  const client = await pool.connect();
  try {
    // 1. Add crops_grown and onboarding_completed to users table
    console.log('Migrating users table (crops_grown, onboarding_completed)...');
    await client.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS crops_grown TEXT[] DEFAULT '{}',
      ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT FALSE;
    `);
    console.log('✓ Users table columns added or already exist.');

    // 2. Create farms table
    console.log('Creating farms table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS farms (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        farmer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        latitude DOUBLE PRECISION,
        longitude DOUBLE PRECISION,
        size_acres NUMERIC(8, 2),
        primary_crops TEXT[] DEFAULT '{}',
        geom GEOGRAPHY(Point, 4326),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_farms_farmer ON farms (farmer_id);
    `);

    // Add spatial trigger for farms table
    await client.query(`
      DROP TRIGGER IF EXISTS trg_farms_geom ON farms;
      CREATE TRIGGER trg_farms_geom
        BEFORE INSERT OR UPDATE OF latitude, longitude ON farms
        FOR EACH ROW
        EXECUTE FUNCTION update_spatial_geom();
    `);
    console.log('✓ Farms table created with PostGIS spatial triggers.');

    // 3. Create crop_scans table
    console.log('Creating crop_scans table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS crop_scans (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        farmer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        image_url TEXT NOT NULL,
        image_data BYTEA,
        mime_type VARCHAR(50) DEFAULT 'image/jpeg',
        crop_type VARCHAR(100),
        diagnosis TEXT NOT NULL,
        confidence_score REAL NOT NULL,
        status VARCHAR(30) NOT NULL CHECK (status IN ('confirmed', 'uncertain', 'pending_review')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_crop_scans_farmer ON crop_scans (farmer_id);
      CREATE INDEX IF NOT EXISTS idx_crop_scans_created ON crop_scans (created_at DESC);
    `);
    console.log('✓ Crop scans table created with image storage and status check.');

    console.log('--- Phase 2 Migrations COMPLETED successfully! ---');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  } finally {
    client.release();
  }
}

if (process.argv[1] && process.argv[1].includes('migrate_phase2')) {
  migratePhase2()
    .then(() => pool.end())
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
