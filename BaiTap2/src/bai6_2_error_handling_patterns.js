/**
 * Bài 6.2: Error Handling Patterns
 * Thực hành các mẫu xử lý lỗi phổ biến
 */

/**
 * Wrapper function bắt và xử lý errors
 * @param {Function} fn - Function to execute
 * @param {Function} errorHandler - Optional error handler
 * @returns {Function} Wrapped function
 */
function tryCatch(fn, errorHandler = null) {
  if (typeof fn !== 'function') {
    throw new Error('fn phải là function');
  }

  return function(...args) {
    try {
      return fn(...args);
    } catch (error) {
      if (errorHandler && typeof errorHandler === 'function') {
        return errorHandler(error);
      }
      return { error: error.message, success: false };
    }
  };
}

/**
 * Parse JSON an toàn, trả về null nếu fail
 * @param {string} jsonString - JSON string to parse
 * @param {*} defaultValue - Default value nếu parse fail
 * @returns {*} Parsed object hoặc defaultValue
 */
function safeJsonParse(jsonString, defaultValue = null) {
  if (typeof jsonString !== 'string') {
    return defaultValue;
  }

  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.warn(`JSON parse error: ${error.message}`);
    return defaultValue;
  }
}

/**
 * Stringify object an toàn
 * @param {*} obj - Object to stringify
 * @param {*} defaultValue - Default value nếu stringify fail
 * @returns {string} JSON string hoặc defaultValue
 */
function safeJsonStringify(obj, defaultValue = '{}') {
  try {
    return JSON.stringify(obj);
  } catch (error) {
    console.warn(`JSON stringify error: ${error.message}`);
    return defaultValue;
  }
}

/**
 * Retry function với exponential backoff
 * @param {Function} fn - Async function to retry
 * @param {number} retries - Số lần retry (mặc định 3)
 * @param {number} delay - Delay ban đầu (ms, mặc định 100)
 * @returns {Promise}
 */
async function withRetry(fn, retries = 3, delay = 100) {
  if (typeof fn !== 'function') {
    throw new Error('fn phải là function');
  }

  if (!Number.isInteger(retries) || retries < 1) {
    throw new Error('retries phải là số nguyên >= 1');
  }

  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        const waitTime = delay * Math.pow(2, attempt - 1);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }
  }
  throw lastError;
}

/**
 * Wrap promise với timeout
 * @param {Promise} promise - Promise to wrap
 * @param {number} ms - Timeout (milliseconds)
 * @returns {Promise} Promise race giữa promise và timeout
 */
function withTimeout(promise, ms) {
  if (!(promise instanceof Promise) && typeof promise.then !== 'function') {
    return Promise.reject(new Error('Tham số đầu tiên phải là Promise'));
  }

  if (typeof ms !== 'number' || ms < 0) {
    throw new Error('ms phải là số không âm');
  }

  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`Timeout sau ${ms}ms`)), ms)
    )
  ]);
}

/**
 * Execute function với default value nếu error
 * @param {Function} fn - Function to execute
 * @param {*} defaultValue - Default value
 * @returns {*}
 */
function withDefault(fn, defaultValue = null) {
  try {
    return fn();
  } catch (error) {
    return defaultValue;
  }
}

/**
 * Execute async function với default value nếu error
 * @param {Function} fn - Async function to execute
 * @param {*} defaultValue - Default value
 * @returns {Promise}
 */
async function withDefaultAsync(fn, defaultValue = null) {
  try {
    return await fn();
  } catch (error) {
    return defaultValue;
  }
}

/**
 * Validate input và throw error nếu không valid
 * @param {*} value - Value to validate
 * @param {string} type - Expected type ('string', 'number', 'object', etc.)
 * @param {string} fieldName - Field name for error message
 * @throws {TypeError}
 */
function validateType(value, type, fieldName = 'value') {
  const actualType = Array.isArray(value) ? 'array' : typeof value;
  if (actualType !== type) {
    throw new TypeError(`${fieldName} phải là ${type}, nhận được ${actualType}`);
  }
}

/**
 * Validate object schema
 * @param {Object} obj - Object to validate
 * @param {Object} schema - Schema { field: 'type' }
 * @throws {Error}
 */
function validateSchema(obj, schema) {
  if (!obj || typeof obj !== 'object') {
    throw new Error('obj phải là object');
  }

  for (const [field, type] of Object.entries(schema)) {
    const value = obj[field];
    const actualType = Array.isArray(value) ? 'array' : typeof value;

    if (actualType !== type && value !== null) {
      throw new Error(`Field '${field}' phải là ${type}, nhận được ${actualType}`);
    }
  }
}

/**
 * Catch specific error type
 * @param {Promise} promise - Promise
 * @param {Function} errorHandler - Error handler
 * @param {Function} errorTypePredicate - Predicate để check error type
 * @returns {Promise}
 */
function catchIf(promise, errorHandler, errorTypePredicate) {
  return promise.catch(error => {
    if (errorTypePredicate(error)) {
      return errorHandler(error);
    }
    throw error;
  });
}

/**
 * Execute function và log error nếu có
 * @param {Function} fn - Function to execute
 * @param {string} context - Context for logging
 * @returns {*}
 */
function withLogging(fn, context = 'Operation') {
  try {
    const result = fn();
    console.log(`✓ ${context} succeeded`);
    return result;
  } catch (error) {
    console.error(`✗ ${context} failed: ${error.message}`);
    throw error;
  }
}

/**
 * Execute async function và log error nếu có
 * @param {Function} fn - Async function
 * @param {string} context - Context for logging
 * @returns {Promise}
 */
async function withLoggingAsync(fn, context = 'Operation') {
  try {
    const result = await fn();
    console.log(`✓ ${context} succeeded`);
    return result;
  } catch (error) {
    console.error(`✗ ${context} failed: ${error.message}`);
    throw error;
  }
}

/**
 * Chain error handlers
 * @param {Promise} promise - Promise
 * @param {Array<Function>} handlers - Error handlers
 * @returns {Promise}
 */
function chainErrorHandlers(promise, handlers = []) {
  if (!Array.isArray(handlers) || handlers.length === 0) {
    return promise;
  }

  return promise.catch(error => {
    for (const handler of handlers) {
      try {
        return handler(error);
      } catch (e) {
        continue;
      }
    }
    throw error;
  });
}

/**
 * Finally pattern - chạy code sau try/catch
 * @param {Promise} promise - Promise
 * @param {Function} finallyFn - Function chạy cuối
 * @returns {Promise}
 */
function withFinally(promise, finallyFn) {
  if (typeof finallyFn !== 'function') {
    throw new Error('finallyFn phải là function');
  }

  return Promise.resolve(promise)
    .then(result => {
      finallyFn();
      return result;
    })
    .catch(error => {
      finallyFn();
      throw error;
    });
}

/**
 * Memoized function error handling
 * @param {Function} fn - Function to memoize
 * @returns {Function}
 */
function memoizeWithErrorHandling(fn) {
  const cache = new Map();
  const errorCache = new Map();

  return function(...args) {
    const key = JSON.stringify(args);

    // Check if error was cached (re-throw it)
    if (errorCache.has(key)) {
      throw errorCache.get(key);
    }

    // Check if result was cached
    if (cache.has(key)) {
      return cache.get(key);
    }

    try {
      const result = fn(...args);
      cache.set(key, result);
      return result;
    } catch (error) {
      errorCache.set(key, error);
      throw error;
    }
  };
}

module.exports = {
  tryCatch,
  safeJsonParse,
  safeJsonStringify,
  withRetry,
  withTimeout,
  withDefault,
  withDefaultAsync,
  validateType,
  validateSchema,
  catchIf,
  withLogging,
  withLoggingAsync,
  chainErrorHandlers,
  withFinally,
  memoizeWithErrorHandling
};
