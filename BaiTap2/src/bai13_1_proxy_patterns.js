/**
 * Bài 13.1: Proxy Patterns
 * Cung cấp các helper sử dụng Proxy và Reflect
 */

/**
 * Tạo object có validation theo schema khi set properties
 * Schema: { propName: (value) => boolean | 'typeString' }
 * @param {Object} target
 * @param {Object} schema
 * @returns {Object} proxy
 */
function createValidatedObject(target, schema = {}) {
  return new Proxy(target, {
    set(obj, prop, value) {
      if (schema.hasOwnProperty(prop)) {
        const rule = schema[prop];
        if (typeof rule === 'function') {
          if (!rule(value)) throw new TypeError(`Invalid value for ${prop}`);
        } else if (typeof rule === 'string') {
          if (typeof value !== rule) throw new TypeError(`Property ${prop} must be ${rule}`);
        }
      }
      return Reflect.set(obj, prop, value);
    }
  });
}

/**
 * Tạo proxy ghi log mọi lần truy cập get/set
 * Trả về object { proxy, logs }
 * @param {Object} target
 * @returns {{proxy: Object, logs: Array<string>}}
 */
function createLoggingProxy(target) {
  const logs = [];
  const proxy = new Proxy(target, {
    get(obj, prop, receiver) {
      logs.push(`get:${String(prop)}`);
      return Reflect.get(obj, prop, receiver);
    },
    set(obj, prop, value, receiver) {
      logs.push(`set:${String(prop)}=${JSON.stringify(value)}`);
      return Reflect.set(obj, prop, value, receiver);
    },
    deleteProperty(obj, prop) {
      logs.push(`delete:${String(prop)}`);
      return Reflect.deleteProperty(obj, prop);
    }
  });

  return { proxy, logs };
}

/**
 * Tạo caching proxy cho hàm (memoization)
 * @param {Function} fn
 * @returns {Function} cached function with .cache Map
 */
function createCachingProxy(fn) {
  const cache = new Map();
  function cached(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const res = fn.apply(this, args);
    cache.set(key, res);
    return res;
  }
  cached.cache = cache;
  return cached;
}

/**
 * Tạo proxy ẩn các private properties (không hiển thị trong enumerate/get)
 * @param {Object} target
 * @param {Array<string>} privateProps
 * @returns {Proxy}
 */
function createPrivateProxy(target, privateProps = []) {
  const priv = new Set(privateProps.map(String));

  return new Proxy(target, {
    get(obj, prop, receiver) {
      if (priv.has(String(prop))) return undefined;
      return Reflect.get(obj, prop, receiver);
    },
    ownKeys(obj) {
      return Reflect.ownKeys(obj).filter(k => !priv.has(String(k)));
    },
    getOwnPropertyDescriptor(obj, prop) {
      if (priv.has(String(prop))) return undefined;
      return Reflect.getOwnPropertyDescriptor(obj, prop);
    },
    has(obj, prop) {
      if (priv.has(String(prop))) return false;
      return Reflect.has(obj, prop);
    }
  });
}

module.exports = {
  createValidatedObject,
  createLoggingProxy,
  createCachingProxy,
  createPrivateProxy
};
