/**
 * Bài 8.2: Router Module
 * Quản lý routing và matching URL
 * @module Router
 */

class Router {
  constructor() {
    this.routes = []; // Lưu trữ: { method, pathRegex, keys, handler }
    this.middlewares = [];
  }

  /**
   * Thêm middleware
   * @param {Function} handler 
   */
  use(handler) {
    this.middlewares.push(handler);
  }

  /**
   * Đăng ký route
   * @param {string} method - GET, POST...
   * @param {string} path - /api/users/:id
   * @param {Function} handler 
   */
  addRoute(method, path, handler) {
    // Chuyển đổi path string thành Regex để bắt params
    // Ví dụ: /users/:id -> /^\/users\/([^/]+)\/?$/
    const keys = [];
    const pathRegexString = path.replace(/:([a-zA-Z0-9_]+)/g, (match, key) => {
      keys.push(key); // Lưu tên param (ví dụ: 'id')
      return '([^/]+)'; // Regex group để bắt value
    });
    
    const pathRegex = new RegExp(`^${pathRegexString}/?$`);

    this.routes.push({
      method: method.toUpperCase(),
      pathRegex,
      keys,
      handler
    });
  }

  get(path, handler) { this.addRoute('GET', path, handler); }
  post(path, handler) { this.addRoute('POST', path, handler); }
  put(path, handler) { this.addRoute('PUT', path, handler); }
  delete(path, handler) { this.addRoute('DELETE', path, handler); }

  /**
   * Tìm route phù hợp
   * @param {string} method 
   * @param {string} urlPath 
   * @returns {Object|null} { handler, params }
   */
  match(method, urlPath) {
    for (const route of this.routes) {
      if (route.method !== method.toUpperCase()) continue;

      const match = urlPath.match(route.pathRegex);
      if (match) {
        // Extract params
        const params = {};
        route.keys.forEach((key, index) => {
          params[key] = match[index + 1]; // index+1 vì group 0 là full string
        });

        return {
          handler: route.handler,
          params
        };
      }
    }
    return null;
  }
}

module.exports = Router;