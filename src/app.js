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

    // =====================================================================
    // US-1: As a user, I want a greeting with my name
    //   GET /api/greet?name=Sara  ->  { "greeting": "Hello, Sara!" }
    //   GET /api/greet            ->  { "greeting": "Hello, friend!" }
    // (US-3 below adds ?lang=ar to this same path)
    // =====================================================================
    if (url.pathname === '/api/greet') {
      const name = url.searchParams.get('name');

      // ===================================================================
      // US-3: As an Arabic user, I want the greeting in Arabic
      //   GET /api/greet?name=Sara&lang=ar  ->  { "greeting": "مرحباً، Sara!" }
      // ===================================================================
      if (url.searchParams.get('lang') === 'ar') {
        const who = name || 'صديقي';
        return sendJson(res, 200, { greeting: `مرحباً، ${who}!` });
      }
      // ----- end of US-3 -----
      
      
      const who = name || 'friend';
      return sendJson(res, 200, { greeting: `Hello, ${who}!` });
    }
    // ----- end of US-1 -----

    // =====================================================================
    // US-2: As an operator, I want to know which version is running
    //   GET /api/version  ->  { "version": "...", "environment": "..." }
    // =====================================================================
    if (url.pathname === '/api/version') {
      return sendJson(res, 200, {
        version: VERSION,
        environment: ENVIRONMENT,
      });
      
    }
    // ----- end of US-2 -----

    return sendJson(res, 404, { error: 'Not found' });
  });
}

module.exports = { createServer };
