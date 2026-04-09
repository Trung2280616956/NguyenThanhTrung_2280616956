const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const Router = require('./bai8_2_router_module');

/**
 * Bài 8.1: Basic HTTP Server Framework
 * Core server logic (Mini Express)
 * @module AppServer
 */
class AppServer {
  constructor() {
    this.router = new Router();
    this.staticFolder = null;
  }

  // Wrapper cho Router methods
  get(path, handler) { this.router.get(path, handler); }
  post(path, handler) { this.router.post(path, handler); }
  put(path, handler) { this.router.put(path, handler); }
  delete(path, handler) { this.router.delete(path, handler); }
  
  // Set thư mục tĩnh
  static(folderPath) {
    this.staticFolder = folderPath;
  }

  /**
   * Parse request body (Async)
   */
  _parseBody(req) {
    return new Promise((resolve, reject) => {
      let body = '';
      req.on('data', chunk => body += chunk.toString());
      req.on('end', () => {
        if (!body) return resolve({});
        
        try {
          const contentType = req.headers['content-type'];
          if (contentType && contentType.includes('application/json')) {
            resolve(JSON.parse(body));
          } else if (contentType && contentType.includes('application/x-www-form-urlencoded')) {
            // Parse query string format: a=1&b=2
            const params = new URLSearchParams(body);
            const obj = {};
            for (const [key, value] of params) obj[key] = value;
            resolve(obj);
          } else {
            resolve(body); // Plain text
          }
        } catch (e) {
          resolve({}); // Parse error -> empty body
        }
      });
      req.on('error', reject);
    });
  }

  /**
   * Helper response methods
   */
  _decorateResponse(res) {
    res.status = (code) => {
      res.statusCode = code;
      return res;
    };
    
    res.json = (data) => {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    };

    res.send = (data) => {
      res.end(data);
    };
  }

  /**
   * Xử lý static file
   */
  _serveStatic(req, res, pathname) {
    if (!this.staticFolder) return false;

    // Bảo mật: ngăn chặn path traversal (../../)
    const safeSuffix = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
    const filePath = path.join(this.staticFolder, safeSuffix);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.png': 'image/png',
        '.jpg': 'image/jpeg'
      };
      
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      fs.createReadStream(filePath).pipe(res);
      return true;
    }
    return false;
  }

  /**
   * Khởi chạy server
   */
  listen(port, callback) {
    const server = http.createServer(async (req, res) => {
      this._decorateResponse(res);

      try {
        const urlObj = new URL(req.url, `http://${req.headers.host}`);
        req.query = Object.fromEntries(urlObj.searchParams);
        req.path = urlObj.pathname;

        // 1. Parse Body
        if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
          req.body = await this._parseBody(req);
        }

        // 2. Find Route
        const match = this.router.match(req.method, req.path);

        if (match) {
          req.params = match.params;
          // Execute handler
          await match.handler(req, res);
        } else {
          // 3. Serve Static File
          const served = this._serveStatic(req, res, req.path);
          if (!served) {
            res.status(404).json({ error: 'Not Found' });
          }
        }
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    });

    return server.listen(port, callback);
  }
}

// Factory function như yêu cầu đề bài
function createServer() {
  return new AppServer();
}

module.exports = { createServer };