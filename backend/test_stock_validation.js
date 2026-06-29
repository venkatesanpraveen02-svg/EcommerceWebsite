const http = require('http');

const makeRequest = (options, postData) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: JSON.parse(data)
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: data
          });
        }
      });
    });
    req.on('error', reject);
    if (postData) {
      req.write(JSON.stringify(postData));
    }
    req.end();
  });
};

async function test() {
  const email = `stocktest_${Date.now()}@example.com`;
  const password = 'Password123!';
  console.log(`Registering user with email: ${email}...`);

  const regRes = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { name: 'Stock Test', email, password });
  
  console.log('Register Response Status:', regRes.statusCode, regRes.body);

  console.log('Logging in...');
  const loginRes = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/login',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { email, password });
  
  console.log('Login Response Status:', loginRes.statusCode);
  const token = loginRes.body.token;
  if (!token) {
    console.error('Failed to get token');
    process.exit(1);
  }

  // 1. Try to add 46 items to cart (exceeding stock of 45)
  console.log('\n--- Test 1: Add 46 items (stock is 45) ---');
  const add46Res = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/cart',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }, { productId: 1, quantity: 46, selectedSize: 'M' });
  console.log('Test 1 Status (Expected 400):', add46Res.statusCode);
  console.log('Test 1 Response Body:', add46Res.body);

  // 2. Try to add 45 items to cart (exactly stock of 45)
  console.log('\n--- Test 2: Add 45 items (stock is 45) ---');
  const add45Res = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/cart',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }, { productId: 1, quantity: 45, selectedSize: 'M' });
  console.log('Test 2 Status (Expected 200):', add45Res.statusCode);
  console.log('Test 2 Response Body:', add45Res.body);

  // 3. Try to add 1 more item (exceeding stock)
  console.log('\n--- Test 3: Add 1 more item (total 46, stock 45) ---');
  const add1Res = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/cart',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }, { productId: 1, quantity: 1, selectedSize: 'M' });
  console.log('Test 3 Status (Expected 400):', add1Res.statusCode);
  console.log('Test 3 Response Body:', add1Res.body);

  console.log('\nTests completed successfully!');
  process.exit(0);
}

test().catch(err => {
  console.error('Test script failed:', err);
  process.exit(1);
});
