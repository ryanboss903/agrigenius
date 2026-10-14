import { pool } from './index.js';

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('Adding subcounty column to produce_listings...');
    await client.query(`
      ALTER TABLE produce_listings 
      ADD COLUMN IF NOT EXISTS subcounty VARCHAR(100);
    `);
    console.log('✓ produce_listings.subcounty column added successfully.');
  } finally {
    client.release();
    await pool.end();
  }
}

migrate().catch(console.error);
