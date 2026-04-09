/**
 * Bài 9.1: Timer Utilities
 * Các tiện ích xử lý thời gian, debounce, throttle, retry...
 * @module timerUtils
 */

/**
 * Trả về Promise resolve sau ms
 * @param {number} ms 
 * @returns {Promise<void>}
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Thêm timeout cho một Promise bất kỳ
 * @param {Promise} promise 
 * @param {number} ms 
 * @returns {Promise}
 */
function timeout(promise, ms) {
  const timeoutPromise = new Promise((_, reject) => {
    const id = setTimeout(() => {
      clearTimeout(id);
      reject(new Error(`Operation timed out after ${ms}ms`));
    }, ms);
  });

  return Promise.race([promise, timeoutPromise]);
}

/**
 * Debounce: Chỉ thực thi fn sau khi ngừng gọi một khoảng thời gian wait
 * @param {Function} fn 
 * @param {number} wait 
 * @returns {Function}
 */
function debounce(fn, wait) {
  let timeoutId;
  return function (...args) {
    const context = this;
    if (timeoutId) clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      fn.apply(context, args);
      timeoutId = null;
    }, wait);
  };
}

/**
 * Throttle: Đảm bảo fn chỉ được gọi nhiều nhất 1 lần trong khoảng limit
 * @param {Function} fn 
 * @param {number} limit 
 * @returns {Function}
 */
function throttle(fn, limit) {
  let inThrottle;
  return function (...args) {
    const context = this;
    if (!inThrottle) {
      fn.apply(context, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Retry một async function với chiến thuật Exponential Backoff
 * @param {Function} fn - Hàm async cần retry
 * @param {Object} options - { retries: 3, delay: 100, factor: 2 }
 * @returns {Promise<any>}
 */
async function retry(fn, options = {}) {
  const retries = options.retries || 3;
  const initialDelay = options.delay || 1000;
  const factor = options.factor || 2;

  let attempt = 0;

  while (attempt <= retries) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === retries) throw error;
      
      const waitTime = initialDelay * Math.pow(factor, attempt);
      await delay(waitTime);
      attempt++;
    }
  }
}

/**
 * Polling: Gọi fn liên tục sau mỗi interval cho đến khi condition trả về true
 * @param {Function} fn - Hàm thực thi (trả về giá trị check)
 * @param {number} interval - Thời gian giữa các lần poll (ms)
 * @param {Function} condition - Hàm kiểm tra kết quả (result) => boolean
 * @param {number} [timeoutMs] - Timeout tổng (optional)
 * @returns {Promise<any>} Kết quả cuối cùng thỏa mãn condition
 */
async function poll(fn, interval, condition, timeoutMs = 30000) {
  const startTime = Date.now();

  while (true) {
    if (Date.now() - startTime > timeoutMs) {
      throw new Error('Polling timed out');
    }

    try {
      const result = await fn();
      if (condition(result)) {
        return result;
      }
    } catch (e) {
      // Ignore error during poll and retry? Tùy logic, ở đây ta cứ continue
    }

    await delay(interval);
  }
}

module.exports = {
  delay,
  timeout,
  debounce,
  throttle,
  retry,
  poll
};