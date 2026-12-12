const http = require('node:http');

const VERSION = process.env.APP_VERSION || 'dev';
const ENVIRONMENT = process.env.APP_ENV || 'local';

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'GET' && url.pathname === '/health') {
      return sendJson(res, 200, { status: 'ok' });
    }

    if (req.method === 'GET' && url.pathname === '/') {
      return sendJson(res, 200, {
        message: 'Hello from the CI/CD workshop',
        version: VERSION,
        environment: ENVIRONMENT,
      });
    }

    // TODO (Lab 1): implement the user story your team picked.
    if (req.method === 'GET' && url.pathname === '/api/greet') {
      const name = url.searchParams.get('name') || 'friend';
      return sendJson(res, 200, { greeting: `Hello, ${name}!` });
    }


    return sendJson(res, 404, { error: 'Not found' });
  });
}

module.exports = { createServer };
