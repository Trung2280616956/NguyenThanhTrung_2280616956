/**
 * Phần 10.1: LocalStorage Wrapper
 * StorageManager - quản lý localStorage với serialize/deserialize, expiry time
 */

/**
 * StorageManager - wrapper cho localStorage
 */
class StorageManager {
  constructor(storage = null) {
    // Default to window.localStorage nếu available
    if (storage) {
      this.storage = storage;
    } else if (typeof window !== 'undefined' && window.localStorage) {
      this.storage = window.localStorage;
    } else {
      // Fallback to in-memory storage cho testing
      this.storage = new Map();
    }
  }

  /**
   * Lưu data với optional expiry time
   * @param {string} key
   * @param {any} value
   * @param {number} expiresIn - milliseconds từ giờ
   */
  set(key, value, expiresIn = null) {
    const data = {
      value,
      timestamp: Date.now()
    };

    if (expiresIn) {
      data.expiresAt = Date.now() + expiresIn;
    }

    const serialized = JSON.stringify(data);

    if (this.storage instanceof Map) {
      this.storage.set(key, serialized);
    } else {
      this.storage.setItem(key, serialized);
    }
  }

  /**
   * Lấy data, return null nếu expired
   * @param {string} key
   * @returns {any} null nếu not found hoặc expired
   */
  get(key) {
    let item;
    if (this.storage instanceof Map) {
      item = this.storage.get(key);
    } else {
      item = this.storage.getItem(key);
    }

    if (!item) {
      return null;
    }

    try {
      const data = JSON.parse(item);

      // Check expiry
      if (data.expiresAt && data.expiresAt < Date.now()) {
        this.remove(key);
        return null;
      }

      return data.value;
    } catch (e) {
      return null;
    }
  }

  /**
   * Xóa item
   * @param {string} key
   */
  remove(key) {
    if (this.storage instanceof Map) {
      this.storage.delete(key);
    } else {
      this.storage.removeItem(key);
    }
  }

  /**
   * Xóa tất cả items
   */
  clear() {
    if (this.storage instanceof Map) {
      this.storage.clear();
    } else {
      this.storage.clear();
    }
  }

  /**
   * Lấy tất cả non-expired items
   * @returns {Object} key-value pairs
   */
  getAll() {
    const result = {};

    if (this.storage instanceof Map) {
      for (const [key, item] of this.storage) {
        const value = this.get(key);
        if (value !== null) {
          result[key] = value;
        }
      }
    } else {
      for (let i = 0; i < this.storage.length; i++) {
        const key = this.storage.key(i);
        const value = this.get(key);
        if (value !== null) {
          result[key] = value;
        }
      }
    }

    return result;
  }

  /**
   * Kiểm tra key có tồn tại và không expired
   * @param {string} key
   * @returns {boolean}
   */
  has(key) {
    return this.get(key) !== null;
  }
}

module.exports = StorageManager;
