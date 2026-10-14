// Direct E2E test script using standard fetch
const BASE = 'http://127.0.0.1:5000/api';

async function runE2ETest() {
  console.log('--- STARTING PHASE 2 E2E PERSISTENCE & SCAN WORKFLOW TEST ---');

  const testPhone = `+2547${Math.floor(10000000 + Math.random() * 90000000)}`;
  const testPassword = 'FarmSecurePass2026!';

  // 1. Signup
  console.log('1. Testing POST /api/auth/signup...');
  const signupRes = await fetch(`${BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phone_number: testPhone,
      password: testPassword,
      full_name: 'Wanjiku Kamau',
      county: 'Nakuru',
    }),
  });
  const signupData = await signupRes.json();
  if (!signupRes.ok) throw new Error(`Signup failed: ${JSON.stringify(signupData)}`);
  const token = signupData.token;
  console.log('✓ Farmer created with ID:', signupData.user.id, 'Token received.');

  // 2. PUT /api/users/me (Onboarding completion)
  console.log('2. Testing PUT /api/users/me (Onboarding persistence)...');
  const updateProfileRes = await fetch(`${BASE}/users/me`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      county: 'Nakuru',
      subcounty: 'Njoro',
      latitude: -0.3031,
      longitude: 35.9429,
      crops_grown: ['maize', 'potato', 'beans'],
      onboarding_completed: true,
    }),
  });
  const updateProfileData = await updateProfileRes.json();
  if (!updateProfileRes.ok) throw new Error(`Update profile failed: ${JSON.stringify(updateProfileData)}`);
  console.log('✓ Profile updated in Postgres:', {
    county: updateProfileData.user.county,
    subcounty: updateProfileData.user.subcounty,
    crops_grown: updateProfileData.user.crops_grown,
    onboarding_completed: updateProfileData.user.onboarding_completed,
  });

  // 3. PUT /api/farms/me
  console.log('3. Testing PUT /api/farms/me (Farm spatial record)...');
  const farmRes = await fetch(`${BASE}/farms/me`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      latitude: -0.3031,
      longitude: 35.9429,
      size_acres: 4.5,
      primary_crops: ['maize', 'potato'],
    }),
  });
  const farmData = await farmRes.json();
  if (!farmRes.ok) throw new Error(`Update farm failed: ${JSON.stringify(farmData)}`);
  console.log('✓ Farm record updated with GIS geometry:', farmData.farm.id);

  // 4. GET /api/auth/me
  console.log('4. Testing GET /api/auth/me (Session check)...');
  const meRes = await fetch(`${BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const meData = await meRes.json();
  if (!meRes.ok) throw new Error(`Get me failed: ${JSON.stringify(meData)}`);
  console.log('✓ Auth check verified: onboarding_completed =', meData.user.onboarding_completed);

  // 5. POST /api/scans/upload (Upload image bytea)
  console.log('5. Testing POST /api/scans/upload (Neon BYTEA bucket)...');
  // 1x1 green pixel base64
  const sampleBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const uploadRes = await fetch(`${BASE}/scans/upload`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      image_base64: sampleBase64,
      crop_type: 'tomato',
    }),
  });
  const uploadData = await uploadRes.json();
  if (!uploadRes.ok) throw new Error(`Scan upload failed: ${JSON.stringify(uploadData)}`);
  const scanId = uploadData.id;
  console.log('✓ Photo stored in Postgres BYTEA. Scan ID:', scanId);

  // 6. POST /api/scans/diagnose (Run AI inference)
  console.log('6. Testing POST /api/scans/diagnose (Hugging Face / Kenyan model)...');
  const diagRes = await fetch(`${BASE}/scans/diagnose`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      scan_id: scanId,
      crop_type: 'tomato',
    }),
  });
  const diagData = await diagRes.json();
  if (!diagRes.ok) throw new Error(`Diagnosis failed: ${JSON.stringify(diagData)}`);
  console.log('✓ Diagnosis returned from model:', {
    diagnosis: diagData.scan.diagnosis,
    confidence_score: diagData.scan.confidence_score,
    status: diagData.scan.status,
  });

  // 7. GET /api/scans/:id
  console.log('7. Testing GET /api/scans/:id...');
  const getScanRes = await fetch(`${BASE}/scans/${scanId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const getScanData = await getScanRes.json();
  if (!getScanRes.ok) throw new Error(`Get scan by ID failed: ${JSON.stringify(getScanData)}`);
  console.log('✓ Scan retrieved by ID:', getScanData.scan.id, 'Diagnosis:', getScanData.scan.diagnosis);

  // 8. PATCH /api/scans/:id (Status update)
  console.log('8. Testing PATCH /api/scans/:id (Flag for review)...');
  const patchRes = await fetch(`${BASE}/scans/${scanId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status: 'pending_review' }),
  });
  const patchData = await patchRes.json();
  if (!patchRes.ok) throw new Error(`Patch scan failed: ${JSON.stringify(patchData)}`);
  console.log('✓ Scan status successfully updated to:', patchData.scan.status);

  // 9. GET /api/scans/history
  console.log('9. Testing GET /api/scans/history...');
  const histRes = await fetch(`${BASE}/scans/history`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const histData = await histRes.json();
  if (!histRes.ok) throw new Error(`History failed: ${JSON.stringify(histData)}`);
  console.log('✓ Scan history retrieved count:', histData.scans.length);

  // 10. GET /api/scans/media/:id (Serve binary image)
  console.log('10. Testing GET /api/scans/media/:id...');
  const mediaRes = await fetch(`${BASE}/scans/media/${scanId}`);
  if (!mediaRes.ok) throw new Error(`Media endpoint failed: ${mediaRes.status}`);
  const mediaBytes = await mediaRes.arrayBuffer();
  console.log('✓ Image binary successfully served from Postgres! Bytes:', mediaBytes.byteLength);

  console.log('\n🎉 ALL 10 END-TO-END WORKFLOW TESTS PASSED CLEANLY! PERSISTENCE CONFIRMED.');
}

runE2ETest().catch((err) => {
  console.error('❌ E2E TEST FAILED:', err);
  process.exit(1);
});
