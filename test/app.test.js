const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../src/app');

let server;
let base;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('GET /health returns ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('GET / returns message, version and environment', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(body.message);
  assert.ok(body.version);
  assert.ok(body.environment);
});

test('unknown route returns 404', async () => {
  const res = await fetch(`${base}/nope`);
  assert.equal(res.status, 404);
});

// =======================================================================
// US-1: As a user, I want a greeting with my name
// =======================================================================
test('US-1: greet by name', async () => {
  const res = await fetch(`${base}/api/greet?name=Enaro`);
  assert.deepEqual(await res.json(),
    { greeting: 'Hello, Enaro!' });
});

test('US-1: greet without a name', async () => {
  const res = await fetch(`${base}/api/greet`);
  assert.deepEqual(await res.json(),
    { greeting: 'Hello, friend!' });
});

// =======================================================================
// US-2: As an operator, I want to know which version is running
// =======================================================================
test('US-2: version', async () => {
  const res = await fetch(`${base}/api/version`);
  const body = await res.json();
  assert.ok(body.version && body.environment);
});

// =======================================================================
// US-3: As an Arabic user, I want the greeting in Arabic
// =======================================================================
test('US-3: Arabic greeting', async () => {
  const res = await fetch(`${base}/api/greet?name=Enaro&lang=ar`);
  assert.deepEqual(await res.json(),
    { greeting: 'مرحباً، Enaro!' });
});

