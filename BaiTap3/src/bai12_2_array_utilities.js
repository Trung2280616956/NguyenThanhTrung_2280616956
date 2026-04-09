/**
 * Bài 12.2: Array Utilities
 * @module ArrayUtils
 */

/**
 * Chia mảng thành các mảng con kích thước size
 * @param {Array} array 
 * @param {number} size 
 */
function chunk(array, size) {
  if (!Array.isArray(array) || size <= 0) return [];
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * Làm phẳng mảng đa chiều
 * @param {Array} array 
 * @param {number} depth 
 */
function flatten(array, depth = 1) {
  return array.flat(depth);
}

/**
 * Loại bỏ phần tử trùng lặp (Primitive types)
 * @param {Array} array 
 */
function unique(array) {
  return [...new Set(array)];
}

/**
 * Lấy phần giao của nhiều mảng (phần tử xuất hiện trong tất cả mảng)
 * @param {...Array} arrays 
 */
function intersection(...arrays) {
  if (arrays.length === 0) return [];
  return arrays.reduce((acc, curr) => {
    return acc.filter(val => curr.includes(val));
  });
}

/**
 * Lấy phần hiệu (có trong arr1 nhưng không có trong arr2)
 * @param {Array} arr1 
 * @param {Array} arr2 
 */
function difference(arr1, arr2) {
  return arr1.filter(val => !arr2.includes(val));
}

/**
 * Xáo trộn mảng (Fisher-Yates Shuffle)
 * @param {Array} array 
 */
function shuffle(array) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

/**
 * Nhóm phần tử theo key
 * @param {Array} array 
 * @param {string|Function} key 
 */
function groupBy(array, key) {
  return array.reduce((result, item) => {
    const groupKey = typeof key === 'function' ? key(item) : item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
}

/**
 * Sắp xếp mảng object theo key
 * @param {Array} array 
 * @param {string} key 
 * @param {string} order 'asc' | 'desc'
 */
function sortBy(array, key, order = 'asc') {
  return [...array].sort((a, b) => {
    if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
    if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
    return 0;
  });
}

module.exports = {
  chunk,
  flatten,
  unique,
  intersection,
  difference,
  shuffle,
  groupBy,
  sortBy
};