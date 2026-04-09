/**
 * Unit Tests cho Bài 8.1: Basic HTTP Server
 */
const { createServer } = require('../src/bai8_1_basic_http_server');
const http = require('http');
const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');

// Mock module fs
jest.mock('fs');

describe('Bài 8.1: Basic HTTP Server (AppServer)', () => {
  let app;

  beforeEach(() => {
    app = createServer();
    jest.clearAllMocks();
  });

  describe('_parseBody()', () => {
    test('parse JSON body thành công', async () => {
      // Giả lập req là một EventEmitter để stream data
      const req = new EventEmitter();
      req.headers = { 'content-type': 'application/json' };

      const bodyPromise = app._parseBody(req);

      // Emit data
      req.emit('data', Buffer.from('{"key": "value"}'));
      req.emit('end');

      const result = await bodyPromise;
      expect(result).toEqual({ key: 'value' });
    });

    test('parse Form URL Encoded thành công', async () => {
      const req = new EventEmitter();
      req.headers = { 'content-type': 'application/x-www-form-urlencoded' };

      const bodyPromise = app._parseBody(req);

      req.emit('data', Buffer.from('name=John&age=30'));
      req.emit('end');

      const result = await bodyPromise;
      expect(result).toEqual({ name: 'John', age: '30' });
    });

    test('trả về string nếu content-type khác', async () => {
      const req = new EventEmitter();
      req.headers = { 'content-type': 'text/plain' };

      const bodyPromise = app._parseBody(req);
      req.emit('data', Buffer.from('Hello'));
      req.emit('end');

      const result = await bodyPromise;
      expect(result).toBe('Hello');
    });

    test('trả về object rỗng nếu JSON lỗi', async () => {
      const req = new EventEmitter();
      req.headers = { 'content-type': 'application/json' };

      const bodyPromise = app._parseBody(req);
      req.emit('data', Buffer.from('{ invalid json '));
      req.emit('end');

      const result = await bodyPromise;
      expect(result).toEqual({});
    });
  });

  describe('_decorateResponse()', () => {
    let res;
    beforeEach(() => {
      // Mock response object
      res = {
        setHeader: jest.fn(),
        end: jest.fn(),
        statusCode: 200
      };
      app._decorateResponse(res);
    });

    test('status() set statusCode và return res', () => {
      const returnedRes = res.status(404);
      expect(res.statusCode).toBe(404);
      expect(returnedRes).toBe(res); // Cho phép chaining
    });

    test('json() set header và gửi stringified data', () => {
      res.json({ a: 1 });
      expect(res.setHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(res.end).toHaveBeenCalledWith('{"a":1}');
    });

    test('send() gửi raw data', () => {
      res.send('ok');
      expect(res.end).toHaveBeenCalledWith('ok');
    });
  });

  describe('_serveStatic()', () => {
    beforeEach(() => {
      app.static('/public');
    });

    test('trả về true và pipe file nếu file tồn tại', () => {
      // Mock file system
      fs.existsSync.mockReturnValue(true);
      fs.statSync.mockReturnValue({ isFile: () => true });
      
      const mockReadStream = { pipe: jest.fn() };
      fs.createReadStream = jest.fn().mockReturnValue(mockReadStream);

      const req = {};
      const res = { writeHead: jest.fn() };

      const served = app._serveStatic(req, res, '/style.css');

      expect(fs.existsSync).toHaveBeenCalled();
      expect(res.writeHead).toHaveBeenCalledWith(200, expect.objectContaining({
        'Content-Type': 'text/css'
      }));
      expect(mockReadStream.pipe).toHaveBeenCalledWith(res);
      expect(served).toBe(true);
    });

    test('trả về false nếu file không tồn tại', () => {
      fs.existsSync.mockReturnValue(false);
      const served = app._serveStatic({}, {}, '/missing.png');
      expect(served).toBe(false);
    });

    test('ngăn chặn Path Traversal (../../)', () => {
      fs.existsSync.mockReturnValue(true);
      fs.statSync.mockReturnValue({ isFile: () => true });

      // Nếu user cố truy cập ../../secret.txt
      app._serveStatic({}, { writeHead: jest.fn() }, '../../secret.txt');

      // Server chỉ nên check trong folder public/secret.txt (đã normalize)
      // Chứ không được check ngoài thư mục public
      const calledPath = fs.existsSync.mock.calls[0][0];
      // Expect path phải nằm trong /public
      // path.join('/public', 'secret.txt') 
      expect(calledPath).not.toContain('..'); 
    });
  });

  describe('Integration methods', () => {
    test('listen() gọi http.createServer', () => {
      const mockServer = { listen: jest.fn() };
      const createServerSpy = jest.spyOn(http, 'createServer').mockReturnValue(mockServer);

      app.listen(3000);
      expect(createServerSpy).toHaveBeenCalled();
      expect(mockServer.listen).toHaveBeenCalledWith(3000, undefined);
    });

    test('đăng ký routes thông qua shorthand', () => {
      const spy = jest.spyOn(app.router, 'get');
      const handler = () => {};
      app.get('/', handler);
      expect(spy).toHaveBeenCalledWith('/', handler);
    });
  });
});