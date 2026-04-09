/**
 * String Utils Module - Xử lý các phép tính với chuỗi
 */

/**
 * Viết hoa chữ cái đầu của chuỗi
 * @param {string} str - Chuỗi cần xử lý
 * @returns {string} - Chuỗi sau khi viết hoa chữ cái đầu
 * @throws {Error} - Nếu input không phải string
 */
function capitalize(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Đảo ngược chuỗi
 * @param {string} str - Chuỗi cần đảo ngược
 * @returns {string} - Chuỗi sau khi đảo ngược
 * @throws {Error} - Nếu input không phải string
 */
function reverse(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  return str.split('').reverse().join('');
}

/**
 * Đếm số từ trong chuỗi
 * @param {string} str - Chuỗi cần đếm
 * @returns {number} - Số từ trong chuỗi
 * @throws {Error} - Nếu input không phải string
 */
function countWords(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  const trimmed = str.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Kiểm tra chuỗi có phải là palindrome không
 * @param {string} str - Chuỗi cần kiểm tra
 * @returns {boolean} - True nếu là palindrome, false nếu không
 * @throws {Error} - Nếu input không phải string
 */
function isPalindrome(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

/**
 * Cắt ngắn chuỗi đến độ dài tối đa
 * @param {string} str - Chuỗi cần cắt
 * @param {number} maxLength - Độ dài tối đa
 * @returns {string} - Chuỗi sau khi cắt ngắn
 * @throws {Error} - Nếu input không hợp lệ
 */
function truncate(str, maxLength) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  if (typeof maxLength !== 'number' || maxLength < 0) {
    throw new Error('maxLength phải là một số dương');
  }
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
}

/**
 * Chuyển chuỗi thành slug URL-friendly
 * @param {string} str - Chuỗi cần chuyển
 * @returns {string} - Slug
 * @throws {Error} - Nếu input không phải string
 */
function slugify(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Chuyển chuỗi thành camelCase
 * @param {string} str - Chuỗi cần chuyển
 * @returns {string} - CamelCase string
 * @throws {Error} - Nếu input không phải string
 */
function camelCase(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  return str
    .trim()
    .split(/\s+/)
    .map((word, index) => {
      if (index === 0) return word.toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join('');
}

/**
 * Chuyển chuỗi thành snake_case
 * @param {string} str - Chuỗi cần chuyển
 * @returns {string} - snake_case string
 * @throws {Error} - Nếu input không phải string
 */
function snakeCase(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  return str
    .trim()
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/\s+/g, '_')
    .toLowerCase();
}

module.exports = {
  capitalize,
  reverse,
  countWords,
  isPalindrome,
  truncate,
  slugify,
  camelCase,
  snakeCase
};
