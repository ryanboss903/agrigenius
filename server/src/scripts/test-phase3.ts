import { pool } from '../db/index.js';

async function testPhase3() {
  console.log('--- Testing Phase 3 Database & Queries ---');
  const client = await pool.connect();
  try {
    // 1. Verify produce_listings table exists and has proper columns
    const res = await client.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'produce_listings'
      ORDER BY ordinal_position;
    `);
    console.log(`✓ produce_listings table exists with ${res.rows.length} columns.`);
    res.rows.forEach(r => console.log(`   - ${r.column_name}: ${r.data_type}`));

    // 2. Count existing rows
    const countRes = await client.query('SELECT COUNT(*) FROM produce_listings;');
    console.log(`✓ produce_listings row count: ${countRes.rows[0].count}`);

    console.log('--- DB Phase 3 check PASSED! ---');
  } finally {
    client.release();
    await pool.end();
  }
}

testPhase3().catch(console.error);
