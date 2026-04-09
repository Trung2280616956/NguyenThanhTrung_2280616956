/**
 * Bài 7.2: Spread Operator
 * Thực hành sử dụng spread operator
 */

/**
 * Deep clone object (không mutate gốc)
 * @param {Object} obj - Object cần clone
 * @returns {Object} Object clone
 */
function cloneDeep(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(item => cloneDeep(item));
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime());
  }

  if (obj instanceof Set) {
    return new Set([...obj].map(item => cloneDeep(item)));
  }

  if (obj instanceof Map) {
    return new Map([...obj].map(([k, v]) => [cloneDeep(k), cloneDeep(v)]));
  }

  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = cloneDeep(obj[key]);
    }
  }
  return cloned;
}

/**
 * Merge nhiều arrays và loại bỏ duplicates
 * @param {...Array} arrays - Các arrays cần merge
 * @returns {Array} Array merge unique
 */
function mergeArraysUnique(...arrays) {
  const merged = arrays.reduce((acc, arr) => {
    if (Array.isArray(arr)) {
      return [...acc, ...arr];
    }
    return acc;
  }, []);

  return [...new Set(merged)];
}

/**
 * Update nested property immutably
 * @param {Object} obj - Object gốc
 * @param {string} path - Nested path (dot notation)
 * @param {*} value - Giá trị mới
 * @returns {Object} Object mới
 */
function updateNestedObject(obj, path, value) {
  if (!obj || typeof obj !== 'object') {
    throw new Error('obj phải là object');
  }

  const keys = path.split('.');
  const lastKey = keys.pop();

  let current = { ...obj };
  let target = current;

  for (const key of keys) {
    target[key] = cloneDeep(target[key] || {});
    target = target[key];
  }

  target[lastKey] = value;
  return current;
}

/**
 * Array push immutably (không mutate array gốc)
 * @param {Array} arr - Array gốc
 * @param {...*} items - Items cần thêm
 * @returns {Array} Array mới
 */
function immutablePush(arr, ...items) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return [...arr, ...items];
}

/**
 * Array pop immutably (không mutate array gốc)
 * @param {Array} arr - Array gốc
 * @returns {Array} Array mới (không có phần tử cuối)
 */
function immutablePop(arr) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return arr.slice(0, -1);
}

/**
 * Array shift immutably (không mutate array gốc)
 * @param {Array} arr - Array gốc
 * @returns {Array} Array mới (không có phần tử đầu)
 */
function immutableShift(arr) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return arr.slice(1);
}

/**
 * Array unshift immutably (không mutate array gốc)
 * @param {Array} arr - Array gốc
 * @param {...*} items - Items cần thêm vào đầu
 * @returns {Array} Array mới
 */
function immutableUnshift(arr, ...items) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return [...items, ...arr];
}

/**
 * Insert item tại index specific (immutably)
 * @param {Array} arr - Array gốc
 * @param {number} index - Vị trí insert
 * @param {*} item - Item cần insert
 * @returns {Array} Array mới
 */
function immutableInsert(arr, index, item) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return [...arr.slice(0, index), item, ...arr.slice(index)];
}

/**
 * Remove item tại index specific (immutably)
 * @param {Array} arr - Array gốc
 * @param {number} index - Vị trí remove
 * @returns {Array} Array mới
 */
function immutableRemove(arr, index) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return [...arr.slice(0, index), ...arr.slice(index + 1)];
}

/**
 * Update item tại index (immutably)
 * @param {Array} arr - Array gốc
 * @param {number} index - Vị trí update
 * @param {*} item - Item mới
 * @returns {Array} Array mới
 */
function immutableUpdate(arr, index, item) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return [...arr.slice(0, index), item, ...arr.slice(index + 1)];
}

/**
 * Combine objects immutably
 * @param {...Object} objects - Các objects cần combine
 * @returns {Object} Object combined
 */
function combineObjects(...objects) {
  return objects.reduce((acc, obj) => {
    if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
      return { ...acc, ...obj };
    }
    return acc;
  }, {});
}

/**
 * Filter array immutably (returns new array)
 * @param {Array} arr - Array gốc
 * @param {Function} predicate - Filter function
 * @returns {Array} Array mới
 */
function immutableFilter(arr, predicate) {
  if (!Array.isArray(arr)) {
    throw new Error('arr phải là mảng');
  }
  return [...arr.filter(predicate)];
}

module.exports = {
  cloneDeep,
  mergeArraysUnique,
  updateNestedObject,
  immutablePush,
  immutablePop,
  immutableShift,
  immutableUnshift,
  immutableInsert,
  immutableRemove,
  immutableUpdate,
  combineObjects,
  immutableFilter
};
