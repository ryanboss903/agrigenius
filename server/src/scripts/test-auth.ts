import app from '../index.js';
import { pool } from '../db/index.js';
import http from 'http';

async function testAuthFlow() {
  console.log('--- Testing AgriGenius Authentication Flow ---');
  const server = http.createServer(app);
  const testPort = 5099;

  await new Promise<void>((resolve) => server.listen(testPort, resolve));
  const baseUrl = `http://localhost:${testPort}/api`;

  try {
    const testPhone = `+254700${Math.floor(100000 + Math.random() * 900000)}`;
    const testPassword = 'FarmSecurePass2026!';

    // 1. Test Health Check
    console.log('Testing GET /api/health...');
    const healthRes = await fetch(`${baseUrl}/health`);
    const healthData = await healthRes.json();
    if (healthRes.status !== 200 || healthData.status !== 'ok') {
      throw new Error(`Health check failed: ${JSON.stringify(healthData)}`);
    }
    console.log('✓ Health check returned: { status: "ok" }');

    // 2. Test Signup
    console.log(`Testing POST /api/auth/signup with phone ${testPhone}...`);
    const signupRes = await fetch(`${baseUrl}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone_number: testPhone,
        password: testPassword,
        full_name: 'Samuel Karanja',
        county: 'Nyeri',
        subcounty: 'Mathira East',
        latitude: -0.4851,
        longitude: 37.1235,
        role: 'farmer',
      }),
    });

    const signupData = await signupRes.json();
    if (signupRes.status !== 201 || !signupData.token || !signupData.user) {
      throw new Error(`Signup failed (${signupRes.status}): ${JSON.stringify(signupData)}`);
    }
    console.log('✓ Signup created user successfully:', signupData.user.id, signupData.user.phone_number);
    console.log('✓ Received initial JWT token on signup.');

    // 3. Test Duplicate Signup Prevention
    console.log('Testing duplicate signup rejection...');
    const dupRes = await fetch(`${baseUrl}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone_number: testPhone,
        password: testPassword,
      }),
    });
    if (dupRes.status !== 409) {
      throw new Error(`Expected 409 for duplicate phone, got ${dupRes.status}`);
    }
    console.log('✓ Duplicate signup correctly rejected with 409 Conflict.');

    // 4. Test Login
    console.log('Testing POST /api/auth/login with valid credentials...');
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone_number: testPhone,
        password: testPassword,
      }),
    });
    const loginData = await loginRes.json();
    if (loginRes.status !== 200 || !loginData.token) {
      throw new Error(`Login failed (${loginRes.status}): ${JSON.stringify(loginData)}`);
    }
    const token = loginData.token;
    console.log('✓ Login returned 200 OK and valid JWT token (expires in 7 days).');

    // 5. Test Login with Invalid Password
    console.log('Testing login with invalid password...');
    const badLoginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone_number: testPhone,
        password: 'WrongPassword!',
      }),
    });
    if (badLoginRes.status !== 401) {
      throw new Error(`Expected 401 for wrong password, got ${badLoginRes.status}`);
    }
    console.log('✓ Bad password rejected with 401 Unauthorized.');

    // 6. Test GET /api/auth/me with Valid Token
    console.log('Testing GET /api/auth/me with valid Bearer token...');
    const meRes = await fetch(`${baseUrl}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const meData = await meRes.json();
    if (meRes.status !== 200 || !meData.user || meData.user.phone_number !== testPhone) {
      throw new Error(`/api/auth/me failed: ${JSON.stringify(meData)}`);
    }
    console.log('✓ /api/auth/me verified user:', meData.user.full_name, `(${meData.user.role})`);

    // 7. Test GET /api/auth/me with No Token
    console.log('Testing GET /api/auth/me with NO token...');
    const noTokenRes = await fetch(`${baseUrl}/auth/me`);
    if (noTokenRes.status !== 401) {
      throw new Error(`Expected 401 for missing token, got ${noTokenRes.status}`);
    }
    console.log('✓ Correctly rejected with 401 when token is missing.');

    // 8. Test GET /api/auth/me with Invalid Token
    console.log('Testing GET /api/auth/me with INVALID token...');
    const invalidTokenRes = await fetch(`${baseUrl}/auth/me`, {
      headers: { Authorization: 'Bearer invalid.bogus.jwt-token' },
    });
    if (invalidTokenRes.status !== 401) {
      throw new Error(`Expected 401 for invalid token, got ${invalidTokenRes.status}`);
    }
    console.log('✓ Correctly rejected with 401 when token is invalid/forged.');

    console.log('--- ALL AUTHENTICATION TESTS PASSED SUCCESSFULLY! ---');
  } finally {
    server.close();
    await pool.end();
  }
}

testAuthFlow()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('FATAL AUTH TEST ERROR:', err);
    process.exit(1);
  });
