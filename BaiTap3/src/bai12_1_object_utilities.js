/**
 * Bài 12.1: Object Utilities
 * Các tiện ích xử lý Object nâng cao (Deep Clone, Deep Merge...)
 * @module ObjectUtils
 */

/**
 * Kiểm tra xem value có phải là Object thuần (plain object) hay không
 * @private
 */
function _isObject(item) {
  return (item && typeof item === 'object' && !Array.isArray(item));
}

/**
 * Deep Clone một object (sử dụng đệ quy)
 * @param {Object} obj 
 * @returns {Object}
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item));
  }

  const cloned = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

/**
 * Deep Merge nhiều objects lại với nhau
 * @param {...Object} objects 
 * @returns {Object}
 */
function deepMerge(...objects) {
  return objects.reduce((prev, obj) => {
    Object.keys(obj).forEach(key => {
      const pVal = prev[key];
      const oVal = obj[key];

      if (Array.isArray(pVal) && Array.isArray(oVal)) {
        // Option 1: Concat arrays
        // prev[key] = pVal.concat(oVal);
        // Option 2: Replace array (thường dùng hơn trong merge config)
        prev[key] = deepClone(oVal);
      } else if (_isObject(pVal) && _isObject(oVal)) {
        prev[key] = deepMerge(pVal, oVal);
      } else {
        prev[key] = deepClone(oVal);
      }
    });
    return prev;
  }, {});
}

/**
 * Lấy giá trị nested trong object theo path (vd: 'a.b.c')
 * @param {Object} obj 
 * @param {string} path 
 * @param {*} defaultValue 
 */
function get(obj, path, defaultValue) {
  const keys = path.split('.');
  let result = obj;
  
  for (const key of keys) {
    if (result === undefined || result === null) return defaultValue;
    result = result[key];
  }
  
  return result === undefined ? defaultValue : result;
}

/**
 * Set giá trị nested (tự tạo object con nếu thiếu)
 * @param {Object} obj 
 * @param {string} path 
 * @param {*} value 
 */
function set(obj, path, value) {
  if (!_isObject(obj)) return obj;
  const keys = path.split('.');
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!current[key] || typeof current[key] !== 'object') {
      current[key] = {};
    }
    current = current[key];
  }

  current[keys[keys.length - 1]] = value;
  return obj;
}

/**
 * Chọn các keys cụ thể từ object
 * @param {Object} obj 
 * @param {string[]} keys 
 */
function pick(obj, keys) {
  const result = {};
  keys.forEach(key => {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[key] = obj[key];
    }
  });
  return result;
}

/**
 * Loại bỏ các keys cụ thể
 * @param {Object} obj 
 * @param {string[]} keys 
 */
function omit(obj, keys) {
  const result = { ...obj };
  keys.forEach(key => {
    delete result[key];
  });
  return result;
}

/**
 * Flatten nested object thành 1 cấp (key nối bằng dấu chấm)
 * { a: { b: 1 } } => { 'a.b': 1 }
 * @param {Object} obj 
 * @param {string} prefix 
 */
function flatten(obj, prefix = '') {
  let result = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const newKey = prefix ? `${prefix}.${key}` : key;
      if (_isObject(obj[key])) {
        Object.assign(result, flatten(obj[key], newKey));
      } else {
        result[newKey] = obj[key];
      }
    }
  }
  return result;
}

/**
 * Unflatten object (ngược lại của flatten)
 * { 'a.b': 1 } => { a: { b: 1 } }
 * @param {Object} obj 
 */
function unflatten(obj) {
  const result = {};
  for (const key in obj) {
    set(result, key, obj[key]);
  }
  return result;
}

module.exports = {
  deepClone,
  deepMerge,
  get,
  set,
  pick,
  omit,
  flatten,
  unflatten
};