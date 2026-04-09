/**
 * Unit Tests cho Bài 7.1: HTTP Client 
 */
const httpClient = require('../src/bai7_1_http_client');
const http = require('http');
const fs = require('fs');
const path = require('path');

describe('Bài 7.1: HTTP Client', () => {
  let server;
  let port;
  let baseUrl;

  // Setup Server local để test
  beforeAll((done) => {
    server = http.createServer((req, res) => {
      // Endpoint echo: trả về body nhận được
      if (req.url === '/echo' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(body);
        });
        return;
      }
      
      // Endpoint json data
      if (req.url === '/data' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Hello World' }));
        return;
      }

      // Endpoint query params
      if (req.url.startsWith('/query')) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        // Trả về url để check query param
        res.end(JSON.stringify({ url: req.url }));
        return;
      }

      // Endpoint 404
      res.writeHead(404);
      res.end('Not Found');
    });

    server.listen(0, () => {
      port = server.address().port;
      baseUrl = `http://localhost:${port}`;
      done();
    });
  });

  afterAll((done) => {
    server.close(done);
  });

  test('GET request trả về JSON data', async () => {
    const res = await httpClient.get(`${baseUrl}/data`);
    expect(res.status).toBe(200);
    expect(res.data).toEqual({ message: 'Hello World' });
  });

  test('POST request gửi và nhận data', async () => {
    const payload = { name: 'Test' };
    const res = await httpClient.post(`${baseUrl}/echo`, payload);
    expect(res.data).toEqual(payload);
  });

  test('GET với query params', async () => {
    const res = await httpClient.get(`${baseUrl}/query`, {
      params: { a: 1, b: 'hello' }
    });
    // URL nhận được sẽ là /query?a=1&b=hello
    expect(res.data.url).toContain('a=1');
    expect(res.data.url).toContain('b=hello');
  });

  test('Xử lý lỗi 404', async () => {
    await expect(httpClient.get(`${baseUrl}/missing`))
      .rejects.toThrow('Request failed with status code 404');
  });

  test('Download file', async () => {
    const dest = path.join(__dirname, 'temp_download.json');
    
    try {
      await httpClient.download(`${baseUrl}/data`, dest);
      
      const content = fs.readFileSync(dest, 'utf8');
      expect(JSON.parse(content)).toEqual({ message: 'Hello World' });
    } finally {
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
    }
  });
});