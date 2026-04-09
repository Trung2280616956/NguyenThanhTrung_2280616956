/**
 * Bài 11.3: LRU Cache
 * Least Recently Used Cache implementation using Map
 * @module LRUCache
 */

class LRUCache {
  /**
   * @param {number} capacity - Số lượng phần tử tối đa
   */
  constructor(capacity) {
    if (capacity <= 0) throw new Error('Capacity must be positive');
    this.capacity = capacity;
    this.cache = new Map(); // Map preserves insertion order
  }

  /**
   * Lấy giá trị và cập nhật độ ưu tiên ("tươi" nhất)
   * @param {*} key 
   */
  get(key) {
    if (!this.cache.has(key)) return undefined;

    // Refresh key: xóa đi và add lại để nó xuống cuối Map (mới nhất)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    
    return value;
  }

  /**
   * Lưu giá trị. Nếu đầy, xóa phần tử ít dùng nhất.
   * @param {*} key 
   * @param {*} value 
   */
  put(key, value) {
    // Nếu key đã tồn tại, xóa cũ để cập nhật mới (đưa xuống cuối)
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    // Nếu chưa tồn tại mà đầy cache, xóa phần tử đầu tiên (LRU)
    else if (this.cache.size >= this.capacity) {
      // Map.keys() trả về iterator theo thứ tự insertion. 
      // Phần tử đầu tiên là cũ nhất.
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }

    this.cache.set(key, value);
  }

  delete(key) {
    return this.cache.delete(key);
  }

  clear() {
    this.cache.clear();
  }

  get size() {
    return this.cache.size;
  }

//Lấy danh sách keys từ cũ nhất -> mới nhất
  keys() {
    return Array.from(this.cache.keys());
  }
}

module.exports = LRUCache;