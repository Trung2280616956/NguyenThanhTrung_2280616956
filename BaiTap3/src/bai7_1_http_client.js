const http = require('http');
const https = require('https');
const fs = require('fs');
const { URL } = require('url');

/**
 * Bài 7.1: HTTP Client Module
 * Client HTTP đơn giản sử dụng native modules
 * @module httpClient
 */

/**
 * Helper function để thực hiện request
 * @private
 */
function _request(method, urlString, data = null, options = {}) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(urlString);
    
    // Xử lý Query Params
    if (options.params) {
      Object.keys(options.params).forEach(key => 
        urlObj.searchParams.append(key, options.params[key])
      );
    }

    const lib = urlObj.protocol === 'https:' ? https : http;
    
    const requestOptions = {
      method: method.toUpperCase(),
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname + urlObj.search,
      headers: options.headers || {},
      timeout: options.timeout || 10000 // Default 10s
    };

    // Tự động thêm Content-Type nếu gửi JSON
    if (data && typeof data === 'object' && !requestOptions.headers['Content-Type']) {
      requestOptions.headers['Content-Type'] = 'application/json';
    }

    const req = lib.request(requestOptions, (res) => {
      // Handle Redirects (301, 302, 307, 308)
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        if (options.redirects !== undefined && options.redirects <= 0) {
          reject(new Error(`Max redirects exceeded`));
          return;
        }
        const redirects = (options.redirects || 5) - 1;
        // Gọi đệ quy request mới
        _request(method, res.headers.location, data, { ...options, redirects })
          .then(resolve)
          .catch(reject);
        return;
      }

      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      
      res.on('end', () => {
        const buffer = Buffer.concat(chunks);
        let body = buffer.toString();
        
        // Auto-parse JSON
        if (res.headers['content-type'] && res.headers['content-type'].includes('application/json')) {
          try {
            body = JSON.parse(body);
          } catch (e) {
            // Giữ nguyên text nếu lỗi parse
          }
        }

        if (res.statusCode >= 400) {
          // Tạo error object nhưng vẫn trả về response để caller xử lý
          const error = new Error(`Request failed with status code ${res.statusCode}`);
          error.status = res.statusCode;
          error.data = body;
          reject(error);
        } else {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: body
          });
        }
      });
    });

    req.on('error', (err) => reject(err));

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    // Gửi data body
    if (data) {
      const bodyData = typeof data === 'object' ? JSON.stringify(data) : data;
      req.write(bodyData);
    }

    req.end();
  });
}

/**
 * GET Request
 */
function get(url, options = {}) {
  return _request('GET', url, null, options);
}

/**
 * POST Request
 */
function post(url, data, options = {}) {
  return _request('POST', url, data, options);
}

/**
 * PUT Request
 */
function put(url, data, options = {}) {
  return _request('PUT', url, data, options);
}

/**
 * DELETE Request
 */
function del(url, options = {}) {
  return _request('DELETE', url, null, options);
}

/**
 * Download file
 * @param {string} url 
 * @param {string} destPath 
 */
function download(url, destPath) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const lib = urlObj.protocol === 'https:' ? https : http;

    const fileStream = fs.createWriteStream(destPath);
    
    const req = lib.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Download failed: Status ${res.statusCode}`));
        return;
      }
      res.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        resolve(true);
      });
    });

    req.on('error', (err) => {
      fs.unlink(destPath, () => {}); // Xóa file lỗi
      reject(err);
    });

    fileStream.on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
}

module.exports = {
  get,
  post,
  put,
  delete: del,
  download
};