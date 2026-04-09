/**
 * Bài 14.1: Regex Utilities
 */

/**
 * Validate email cơ bản (không quá RFC nhưng đủ cho bài tập)
 * @param {string} email
 * @returns {boolean}
 */
function validateEmail(email) {
  if (typeof email !== 'string') return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Validate điện thoại VN: bắt đầu bằng 0 và 9 chữ số sau (tổng 10 kí tự)
 * @param {string} phone
 * @returns {boolean}
 */
function validatePhone(phone) {
  if (typeof phone !== 'string') return false;
  const re = /^0\d{9}$/; // simple 10-digit VN mobile
  return re.test(phone.replace(/\s+/g, ''));
}

/**
 * Validate password strength: >=8 chars, có chữ hoa, chữ thường, số, ký tự đặc biệt
 * @param {string} password
 * @returns {boolean}
 */
function validatePassword(password) {
  if (typeof password !== 'string') return false;
  if (password.length < 8) return false;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecial = /[!@#\$%\^&\*\(\)_\+\-=`~\[\]\\{};':"\\|,.<>\/?]/.test(password);
  return hasLower && hasUpper && hasDigit && hasSpecial;
}

/**
 * Extract URLs from text (http(s) and www)
 * @param {string} text
 * @returns {Array<string>}
 */
function extractUrls(text) {
  if (typeof text !== 'string') return [];
  const re = /((https?:\/\/|www\.)[\w\-@:%._\+~#=]{2,256}(:\d+)?(\/[\w\-@:%_\+.~#?&//=]*)?)/gi;
  const matches = [];
  let m;
  while ((m = re.exec(text)) !== null) {
    matches.push(m[0]);
  }
  return matches;
}

/**
 * Highlight matches of pattern in text by wrapping in <mark>...</mark>
 * pattern can be string or RegExp
 * @param {string} text
 * @param {string|RegExp} pattern
 * @returns {string}
 */
function highlightMatches(text, pattern) {
  if (typeof text !== 'string') return '';
  let re;
  if (pattern instanceof RegExp) {
    re = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g');
  } else {
    const esc = pattern.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
    re = new RegExp(esc, 'g');
  }
  return text.replace(re, match => `<mark>${match}</mark>`);
}

module.exports = {
  validateEmail,
  validatePhone,
  validatePassword,
  extractUrls,
  highlightMatches
};
