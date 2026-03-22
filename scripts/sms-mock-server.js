const http = require('http');

const port = Number(process.env.SMS_MOCK_PORT || 4010);

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.url === '/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      service: 'sms-mock',
      status: 'ok',
      timestamp: new Date().toISOString()
    });
  }

  if (req.url === '/send' && req.method === 'POST') {
    return sendJson(res, 201, {
      message: 'SMS enviado no mock',
      code: '123456'
    });
  }

  return sendJson(res, 404, { error: 'Not Found' });
});

server.listen(port, () => {
  console.log(`SMS mock online em http://localhost:${port}`);
});
