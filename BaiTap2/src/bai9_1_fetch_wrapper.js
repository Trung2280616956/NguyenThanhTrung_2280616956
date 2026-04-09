/**
 * HttpClient - simple fetch wrapper
 * - Methods: get, post, put, delete
 * - Automatic JSON handling
 * - Request/Response interceptors
 * - Custom HttpError
 */

/**
 * Custom HTTP Error
 */
class HttpError extends Error {
  /**
   * @param {number} status
   * @param {string} message
   * @param {any} body
   */
  constructor(status, message, body = null) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.body = body;
  }
}

/**
 * HttpClient class
 */
class HttpClient {
  constructor(baseURL = '') {
    this.baseURL = baseURL;
    this.requestInterceptors = [];
    this.responseInterceptors = [];
  }

  /**
   * Thêm request interceptor - hàm nhận config và trả về config
   * @param {Function} fn
   */
  addRequestInterceptor(fn) {
    this.requestInterceptors.push(fn);
  }

  /**
   * Thêm response interceptor - hàm nhận response và trả về response
   * @param {Function} fn
   */
  addResponseInterceptor(fn) {
    this.responseInterceptors.push(fn);
  }

  async _applyRequestInterceptors(config) {
    let cfg = { ...config };
    for (const fn of this.requestInterceptors) {
      // allow async interceptors
      // eslint-disable-next-line no-await-in-loop
      cfg = await fn(cfg) || cfg;
    }
    return cfg;
  }

  async _applyResponseInterceptors(response) {
    let resp = response;
    for (const fn of this.responseInterceptors) {
      // eslint-disable-next-line no-await-in-loop
      resp = await fn(resp) || resp;
    }
    return resp;
  }

  async request(path, options = {}) {
    if (typeof fetch !== 'function') {
      throw new Error('Global fetch is not available in this environment');
    }

    const url = this.baseURL ? `${this.baseURL}${path}` : path;
    let config = {
      method: 'GET',
      headers: { ...options.headers },
      ...options
    };

    config = await this._applyRequestInterceptors(config);

    const res = await fetch(url, config);
    const processedRes = await this._applyResponseInterceptors(res);

    // Try parse JSON if possible
    const contentType = processedRes.headers && processedRes.headers.get ? processedRes.headers.get('content-type') : null;
    let body = null;
    if (contentType && contentType.includes('application/json')) {
      try {
        body = await processedRes.json();
      } catch (e) {
        body = null;
      }
    } else {
      try {
        body = await processedRes.text();
      } catch (e) {
        body = null;
      }
    }

    if (!processedRes.ok) {
      throw new HttpError(processedRes.status, `HTTP Error: ${processedRes.status}`, body);
    }

    return body;
  }

  async get(path, options = {}) {
    return this.request(path, { ...options, method: 'GET' });
  }

  async post(path, data, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const body = JSON.stringify(data);
    return this.request(path, { ...options, method: 'POST', headers, body });
  }

  async put(path, data, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const body = JSON.stringify(data);
    return this.request(path, { ...options, method: 'PUT', headers, body });
  }

  async delete(path, options = {}) {
    return this.request(path, { ...options, method: 'DELETE' });
  }
}

// Export
module.exports = {
  HttpClient,
  HttpError,
  defaultClient: new HttpClient('')
};
