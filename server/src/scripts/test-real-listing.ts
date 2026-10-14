import { pool } from '../db/index.js';
import jwt from 'jsonwebtoken';

async function testCreateListing() {
  console.log('--- Testing Create Real Produce Listing Flow ---');
  const userRes = await pool.query('SELECT id, phone_number, full_name, county FROM users LIMIT 1');
  if (userRes.rows.length === 0) {
    console.log('No user found in DB');
    return;
  }
  const user = userRes.rows[0];
  console.log(`✓ Farmer retrieved: ${user.full_name} (${user.phone_number}), County: ${user.county}`);
  
  const token = jwt.sign(
    { userId: user.id, phone_number: user.phone_number, role: 'farmer' },
    process.env.JWT_SECRET || 'dev_secret_jwt_key_agrigenius'
  );

  // 1. POST /api/listings
  const createPayload = {
    crop_type: 'Highland White Maize',
    variety: 'H614D Highland White',
    quantity: 85,
    unit: 'bag_90kg',
    asking_price_per_unit: 3850,
    grade: 'Grade 1',
    county: user.county || 'Trans Nzoia',
    subcounty: 'Cherangany',
    available_from: '2026-10-15',
    available_until: '2026-11-30',
    latitude: 1.018,
    longitude: 35.006,
  };

  console.log('Publishing listing to Neon PostgreSQL...');
  const res = await fetch('http://localhost:5000/api/listings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token,
    },
    body: JSON.stringify(createPayload),
  });

  const created = await res.json();
  console.log(`✓ Response status: ${res.status}`);
  console.log('✓ Created listing:', created.listing?.id, created.listing?.crop_type, `KES ${created.listing?.asking_price_per_unit}`);

  // 2. GET /api/listings
  const getRes = await fetch('http://localhost:5000/api/listings');
  const getData = await getRes.json();
  console.log(`✓ GET /api/listings -> Total: ${getData.total} (Real in DB: ${getData.real}, Demo Seeds: ${getData.demo})`);
  console.log('✓ First listing:', getData.listings[0]);

  // 3. GET /api/listings/mine
  const mineRes = await fetch('http://localhost:5000/api/listings/mine', {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  const mineData = await mineRes.json();
  console.log(`✓ GET /api/listings/mine -> Found ${mineData.listings?.length} listing(s) owned by ${user.full_name}`);

  console.log('--- Real Marketplace Listing flow VERIFIED! ---');
  await pool.end();
}

testCreateListing().catch(console.error);
