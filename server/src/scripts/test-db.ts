import { pool } from '../db/index.js';

async function testDatabase() {
  console.log('--- Testing Neon PostgreSQL & PostGIS Connection ---');
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('ERROR: DATABASE_URL environment variable is missing.');
    process.exit(1);
  }

  // Mask credentials for clean logging
  const maskedUrl = databaseUrl.replace(/:\/\/([^:]+):([^@]+)@/, '://$1:****@');
  console.log(`Connecting to: ${maskedUrl}`);

  const client = await pool.connect();
  try {
    // 1. Test basic connection & PostgreSQL version
    const versionRes = await client.query('SELECT version();');
    console.log('✓ PostgreSQL connected successfully.');
    console.log(`  Engine: ${versionRes.rows[0].version}`);

    // 2. Enable & test PostGIS extension
    console.log('Checking PostGIS extension...');
    await client.query('CREATE EXTENSION IF NOT EXISTS postgis;');
    const postgisRes = await client.query('SELECT PostGIS_Version();');
    console.log('✓ PostGIS extension is ACTIVE!');
    console.log(`  PostGIS Version: ${postgisRes.rows[0].postgis_version}`);

    // 3. Test a quick PostGIS spatial calculation
    // e.g. distance between Nairobi (-1.2921, 36.8219) and Nakuru (-0.3031, 36.0800)
    const distanceRes = await client.query(`
      SELECT ST_Distance(
        ST_SetSRID(ST_MakePoint(36.8219, -1.2921), 4326)::geography,
        ST_SetSRID(ST_MakePoint(36.0800, -0.3031), 4326)::geography
      ) / 1000 AS distance_km;
    `);
    const distanceKm = Math.round(Number(distanceRes.rows[0].distance_km));
    console.log(`✓ Spatial calculation verified (Nairobi to Nakuru ~ ${distanceKm} km).`);

    console.log('--- All Database & PostGIS checks PASSED successfully! ---');
  } catch (error) {
    console.error('DATABASE TEST FAILED:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

testDatabase();
