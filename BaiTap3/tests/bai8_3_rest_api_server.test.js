/**
 * unit Tests cho Bài 8.3: REST API Server
 */
const app = require('../src/bai8_3_rest_api_server');
const http = require('http');

/**
 * Helper function để gửi request tới server test
 */
function request(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3001, // Test port
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            body: body ? JSON.parse(body) : {}
          });
        } catch (e) {
          resolve({ status: res.statusCode, body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

describe('Bài 8: REST API Server', () => {
  let server;

  // Khởi động server trước khi test
  beforeAll((done) => {
    server = app.listen(3001, () => {
      done();
    });
  });

  // Đóng server sau khi test
  afterAll((done) => {
    server.close(done);
  });

  describe('GET /api/tasks', () => {
    test('trả về danh sách tasks', async () => {
      const res = await request('GET', '/api/tasks');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/tasks/:id', () => {
    test('trả về task cụ thể nếu tồn tại', async () => {
      const res = await request('GET', '/api/tasks/1');
      expect(res.status).toBe(200);
      expect(res.body.id).toBe(1);
    });

    test('trả về 404 nếu không tìm thấy', async () => {
      const res = await request('GET', '/api/tasks/999');
      expect(res.status).toBe(404);
    });
  });

  describe('POST /api/tasks', () => {
    test('tạo task mới thành công', async () => {
      const newTask = { title: 'New Integration Test' };
      const res = await request('POST', '/api/tasks', newTask);
      
      expect(res.status).toBe(201);
      expect(res.body.title).toBe(newTask.title);
      expect(res.body.id).toBeDefined();
    });

    test('trả về 400 nếu dữ liệu không hợp lệ', async () => {
      const res = await request('POST', '/api/tasks', {}); // Thiếu title
      expect(res.status).toBe(400);
    });
  });

  describe('PUT /api/tasks/:id', () => {
    test('cập nhật task thành công', async () => {
      const updateData = { completed: true };
      const res = await request('PUT', '/api/tasks/1', updateData);
      
      expect(res.status).toBe(200);
      expect(res.body.completed).toBe(true);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    test('xóa task thành công', async () => {
      // Tạo task tạm để xóa
      const createRes = await request('POST', '/api/tasks', { title: 'To Delete' });
      const idToDelete = createRes.body.id;

      const delRes = await request('DELETE', `/api/tasks/${idToDelete}`);
      expect(delRes.status).toBe(200);

      // Check lại xem còn không
      const checkRes = await request('GET', `/api/tasks/${idToDelete}`);
      expect(checkRes.status).toBe(404);
    });
  });

  describe('GET /api/tasks/search', () => {
    test('tìm kiếm task theo query', async () => {
      const res = await request('GET', '/api/tasks/search?q=Node');
      expect(res.status).toBe(200);
      // Data mẫu có "Học Node.js"
      expect(res.body.length).toBeGreaterThanOrEqual(1);
      expect(res.body[0].title).toMatch(/Node/i);
    });
  });
});