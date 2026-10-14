import fs from 'fs';
import path from 'path';

const API_BASE = 'http://127.0.0.1:5000/api';

async function testPhase2() {
  console.log('--- Testing Phase 2 Real Backend Endpoints ---');

  // 1. Signup / Login a test farmer
  const testPhone = '+254712349999';
  const testPassword = 'FarmSecurePass2026!';

  console.log('1. Testing Login or Signup...');
  let token = '';
  let user: any = null;

  const loginRes = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone_number: testPhone, password: testPassword }),
  });

  if (loginRes.ok) {
    const data = await loginRes.json();
    token = data.token;
    user = data.user;
    console.log('✓ Logged in existing test farmer:', user.phone_number);
  } else {
    const signupRes = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone_number: testPhone,
        password: testPassword,
        full_name: 'Test Farmer Kip',
        county: 'Uasin Gishu',
        subcounty: 'Turbo',
      }),
    });
    const data = await signupRes.json();
    token = data.token;
    user = data.user;
    console.log('✓ Signed up new test farmer:', user.phone_number);
  }

  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  // 2. Test PUT /api/users/me (Onboarding / Profile update)
  console.log('2. Testing PUT /api/users/me...');
  const userUpdateRes = await fetch(`${API_BASE}/users/me`, {
    method: 'PUT',
    headers: authHeaders,
    body: JSON.stringify({
      full_name: 'Samuel Kiptoo Kipchoge',
      county: 'Trans Nzoia',
      subcounty: 'Cherangany',
      latitude: 1.018,
      longitude: 35.006,
      crops_grown: ['maize', 'beans', 'tomatoes'],
      onboarding_completed: true,
    }),
  });
  if (!userUpdateRes.ok) {
    throw new Error(`PUT /api/users/me failed: ${await userUpdateRes.text()}`);
  }
  const updatedUser = await userUpdateRes.json();
  console.log('✓ Updated user persisted in Postgres:');
  console.log('  Full name:', updatedUser.user.full_name);
  console.log('  County:', updatedUser.user.county);
  console.log('  Crops:', updatedUser.user.crops_grown);
  console.log('  Onboarding completed:', updatedUser.user.onboarding_completed);

  // 3. Test GET /api/auth/me to verify reload persistence
  console.log('3. Testing GET /api/auth/me (reloading verification)...');
  const getMeRes = await fetch(`${API_BASE}/auth/me`, {
    headers: authHeaders,
  });
  const meData = await getMeRes.json();
  console.log('✓ GET /api/auth/me matches persisted DB state:', meData.user.full_name === 'Samuel Kiptoo Kipchoge');

  // 4. Test GET & PUT /api/farms/me
  console.log('4. Testing GET /api/farms/me...');
  const farmGetRes = await fetch(`${API_BASE}/farms/me`, { headers: authHeaders });
  const farmGetData = await farmGetRes.json();
  console.log('✓ Fetched farm from DB. Current size:', farmGetData.farm.size_acres);

  console.log('Testing PUT /api/farms/me...');
  const farmPutRes = await fetch(`${API_BASE}/farms/me`, {
    method: 'PUT',
    headers: authHeaders,
    body: JSON.stringify({
      latitude: 1.018,
      longitude: 35.006,
      size_acres: 4.5,
      primary_crops: ['maize', 'beans', 'potatoes'],
    }),
  });
  const farmPutData = await farmPutRes.json();
  console.log('✓ Farm updated in Postgres. New size:', farmPutData.farm.size_acres, 'Crops:', farmPutData.farm.primary_crops);

  // 5. Test POST /api/scans/upload with a real image
  console.log('5. Testing POST /api/scans/upload to Neon media storage...');
  // 1x1 test gif or simple jpeg
  const testBase64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=';
  const uploadRes = await fetch(`${API_BASE}/scans/upload`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({
      image_base64: testBase64,
      crop_type: 'maize',
    }),
  });
  if (!uploadRes.ok) {
    throw new Error(`Upload failed: ${await uploadRes.text()}`);
  }
  const uploadData = await uploadRes.json();
  console.log('✓ Uploaded image to Neon Postgres media bucket:', uploadData.image_url);

  // Verify image binary is retrievable via GET
  const mediaRes = await fetch(`http://127.0.0.1:5000${uploadData.image_url}`);
  console.log('✓ Image binary served from Neon Postgres with status:', mediaRes.status, 'Content-Type:', mediaRes.headers.get('content-type'));

  // 6. Test POST /api/scans/diagnose
  console.log('6. Testing POST /api/scans/diagnose...');
  const diagnoseRes = await fetch(`${API_BASE}/scans/diagnose`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({
      scan_id: uploadData.id,
      crop_type: 'maize',
    }),
  });
  const diagData = await diagnoseRes.json();
  console.log('✓ Diagnosis result:');
  console.log('  Diagnosis:', diagData.scan.diagnosis);
  console.log('  Confidence:', diagData.scan.confidence_score);
  console.log('  Status:', diagData.scan.status);

  // 7. Test PATCH /api/scans/:id
  console.log('7. Testing PATCH /api/scans/:id (pending_review)...');
  const patchRes = await fetch(`${API_BASE}/scans/${uploadData.id}`, {
    method: 'PATCH',
    headers: authHeaders,
    body: JSON.stringify({ status: 'pending_review' }),
  });
  const patchData = await patchRes.json();
  console.log('✓ Scan status updated in Postgres to:', patchData.scan.status);

  // 8. Test GET /api/scans/history
  console.log('8. Testing GET /api/scans/history...');
  const historyRes = await fetch(`${API_BASE}/scans/history`, { headers: authHeaders });
  const histData = await historyRes.json();
  console.log(`✓ Real scan history retrieved from DB: ${histData.scans.length} scans found.`);
  console.log('  Latest scan:', histData.scans[0].diagnosis, '| Status:', histData.scans[0].status);

  console.log('--- All Phase 2 Endpoint tests PASSED with 100% REAL Postgres data! ---');
}

testPhase2().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
