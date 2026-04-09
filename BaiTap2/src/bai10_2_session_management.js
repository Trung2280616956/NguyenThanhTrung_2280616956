/**
 * Phần 10.2: Session Management
 * Session utils - createSession, getSession, updateSession, destroySession, isSessionValid
 */

const StorageManager = require('./bai10_1_localstorage_wrapper');

const SESSION_KEY = '__SESSION__';
const TOKEN_KEY = '__TOKEN__';
const SESSION_DURATION = 30 * 60 * 1000; // 30 phút
const TOKEN_REFRESH_THRESHOLD = 5 * 60 * 1000; // refresh khi còn 5 phút

/**
 * Session Manager
 */
class SessionManager {
  constructor(storage = null) {
    this.storage = new StorageManager(storage);
    this.tokenRefreshCallback = null;
  }

  /**
   * Tạo session mới
   * @param {Object} userData
   * @returns {Object} session
   */
  createSession(userData) {
    const session = {
      user: userData,
      createdAt: Date.now(),
      expiresAt: Date.now() + SESSION_DURATION,
      token: this._generateToken()
    };

    this.storage.set(SESSION_KEY, session, SESSION_DURATION);
    this.storage.set(TOKEN_KEY, session.token, SESSION_DURATION);

    return session;
  }

  /**
   * Lấy session hiện tại
   * @returns {Object|null}
   */
  getSession() {
    return this.storage.get(SESSION_KEY);
  }

  /**
   * Cập nhật session
   * @param {Object} data - data to merge
   */
  updateSession(data) {
    const session = this.getSession();
    if (!session) {
      throw new Error('Session not found');
    }

    const updated = { ...session, ...data };
    this.storage.set(SESSION_KEY, updated, SESSION_DURATION);
    return updated;
  }

  /**
   * Xóa session
   */
  destroySession() {
    this.storage.remove(SESSION_KEY);
    this.storage.remove(TOKEN_KEY);
  }

  /**
   * Kiểm tra session còn hiệu lực
   * @returns {boolean}
   */
  isSessionValid() {
    const session = this.getSession();
    if (!session) {
      return false;
    }

    // Check expiry
    if (session.expiresAt < Date.now()) {
      this.destroySession();
      return false;
    }

    // Auto-refresh nếu token sắp hết hạn
    if (session.expiresAt - Date.now() < TOKEN_REFRESH_THRESHOLD) {
      this._refreshToken();
    }

    return true;
  }

  /**
   * Lấy token
   * @returns {string|null}
   */
  getToken() {
    return this.storage.get(TOKEN_KEY);
  }

  /**
   * Private: Generate token
   */
  _generateToken() {
    return `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Private: Refresh token
   */
  _refreshToken() {
    const session = this.getSession();
    if (!session) {
      return;
    }

    const newToken = this._generateToken();
    session.token = newToken;
    session.expiresAt = Date.now() + SESSION_DURATION;

    this.storage.set(SESSION_KEY, session, SESSION_DURATION);
    this.storage.set(TOKEN_KEY, newToken, SESSION_DURATION);

    if (this.tokenRefreshCallback) {
      this.tokenRefreshCallback(newToken);
    }
  }

  /**
   * Set token refresh callback
   */
  onTokenRefresh(callback) {
    this.tokenRefreshCallback = callback;
  }
}

// Export singleton instance
const sessionManager = new SessionManager();

module.exports = {
  SessionManager,
  sessionManager,
  createSession: (userData) => sessionManager.createSession(userData),
  getSession: () => sessionManager.getSession(),
  updateSession: (data) => sessionManager.updateSession(data),
  destroySession: () => sessionManager.destroySession(),
  isSessionValid: () => sessionManager.isSessionValid(),
  getToken: () => sessionManager.getToken(),
  onTokenRefresh: (callback) => sessionManager.onTokenRefresh(callback)
};
