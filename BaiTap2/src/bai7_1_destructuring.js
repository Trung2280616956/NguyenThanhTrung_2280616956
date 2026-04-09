/**
 * Bài 7.1: Destructuring
 * Thực hành destructuring assignment trong JavaScript
 */

/**
 * Lấy thông tin user từ nested object
 * @param {Object} user - User object
 * @returns {Object} Object chứa extracted info
 */
function extractUserInfo(user) {
  if (!user || typeof user !== 'object') {
    throw new Error('user phải là object');
  }

  const {
    name,
    contact: { email = 'N/A', phone = 'N/A' } = {},
    address: { city = 'N/A', country = 'N/A' } = {},
    age
  } = user;

  return {
    name,
    email,
    phone,
    city,
    country,
    age
  };
}

/**
 * Hoán đổi giá trị của hai biến
 * @param {*} a - Giá trị thứ nhất
 * @param {*} b - Giá trị thứ hai
 * @returns {Array} [b, a]
 */
function swapValues(a, b) {
  return [b, a];
}

/**
 * Lấy phần tử đầu tiên và rest của array
 * @param {Array} array - Array cần xử lý
 * @returns {Object} Object {first, rest}
 */
function getFirstAndRest(array) {
  if (!Array.isArray(array)) {
    throw new Error('array phải là mảng');
  }

  if (array.length === 0) {
    return { first: undefined, rest: [] };
  }

  const [first, ...rest] = array;
  return { first, rest };
}

/**
 * Lấy n phần tử đầu tiên và rest của array
 * @param {Array} array - Array cần xử lý
 * @param {number} n - Số phần tử đầu
 * @returns {Object} Object {head, tail}
 */
function getHeadAndTail(array, n = 1) {
  if (!Array.isArray(array)) {
    throw new Error('array phải là mảng');
  }

  const head = array.slice(0, n);
  const tail = array.slice(n);
  return { head, tail };
}

/**
 * Merge nhiều objects lại thành một
 * @param {...Object} objects - Các objects cần merge
 * @returns {Object} Object merge
 */
function mergeObjects(...objects) {
  return objects.reduce((acc, obj) => {
    if (obj && typeof obj === 'object') {
      return { ...acc, ...obj };
    }
    return acc;
  }, {});
}

/**
 * Xóa property khỏi object và trả về object mới
 * @param {Object} obj - Object gốc
 * @param {string} prop - Property cần xóa
 * @returns {Object} Object mới không có property
 */
function removeProperty(obj, prop) {
  if (!obj || typeof obj !== 'object') {
    throw new Error('obj phải là object');
  }

  const { [prop]: _, ...rest } = obj;
  return rest;
}

/**
 * Xóa nhiều properties khỏi object
 * @param {Object} obj - Object gốc
 * @param {Array<string>} props - Array properties cần xóa
 * @returns {Object} Object mới không có các properties
 */
function removeProperties(obj, props = []) {
  if (!obj || typeof obj !== 'object') {
    throw new Error('obj phải là object');
  }

  if (!Array.isArray(props)) {
    throw new Error('props phải là mảng');
  }

  const propsSet = new Set(props);
  return Object.keys(obj).reduce((acc, key) => {
    if (!propsSet.has(key)) {
      acc[key] = obj[key];
    }
    return acc;
  }, {});
}

/**
 * Rename properties của object
 * @param {Object} obj - Object gốc
 * @param {Object} mapping - Object mapping {oldKey: newKey}
 * @returns {Object} Object với keys đã rename
 */
function renameProperties(obj, mapping = {}) {
  if (!obj || typeof obj !== 'object') {
    throw new Error('obj phải là object');
  }

  const result = {};
  Object.entries(obj).forEach(([key, value]) => {
    const newKey = mapping[key] || key;
    result[newKey] = value;
  });
  return result;
}

/**
 * Destructure array và assign đến parameters
 * @param {Array} array - Array cần destructure
 * @returns {Object} Object chứa các phần tử
 */
function destructureArray(array) {
  if (!Array.isArray(array)) {
    throw new Error('array phải là mảng');
  }

  const [a, b, c = 'default'] = array;
  return { a, b, c };
}

/**
 * Lấy nested value từ object với default
 * @param {Object} obj - Object
 * @param {string} path - Nested path (e.g., 'user.profile.name')
 * @param {*} defaultValue - Default value
 * @returns {*}
 */
function getNestedValue(obj, path, defaultValue = null) {
  if (!obj || typeof obj !== 'object') {
    return defaultValue;
  }

  const keys = path.split('.');
  let current = obj;

  for (const key of keys) {
    current = current[key];
    if (current === undefined) {
      return defaultValue;
    }
  }

  return current;
}

module.exports = {
  extractUserInfo,
  swapValues,
  getFirstAndRest,
  getHeadAndTail,
  mergeObjects,
  removeProperty,
  removeProperties,
  renameProperties,
  destructureArray,
  getNestedValue
};
