/**
 * Validator Module - Kiểm tra tính hợp lệ của dữ liệu
 */

/**
 * Kiểm tra email hợp lệ
 * @param {string} str - Email cần kiểm tra
 * @returns {boolean} - True nếu email hợp lệ
 * @throws {Error} - Nếu input không phải string
 */
function isEmail(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(str);
}

/**
 * Kiểm tra URL hợp lệ
 * @param {string} str - URL cần kiểm tra
 * @returns {boolean} - True nếu URL hợp lệ
 * @throws {Error} - Nếu input không phải string
 */
function isURL(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

/**
 * Kiểm tra số điện thoại Việt Nam hợp lệ
 * @param {string} str - Số điện thoại cần kiểm tra
 * @returns {boolean} - True nếu số điện thoại VN hợp lệ
 * @throws {Error} - Nếu input không phải string
 */
function isPhoneVN(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  // Định dạng số điện thoại VN: 10 chữ số bắt đầu với 0
  const phoneRegex = /^0\d{9}$/;
  return phoneRegex.test(str);
}

/**
 * Kiểm tra password mạnh
 * Yêu cầu: ít nhất 8 ký tự, chứa chữ hoa, chữ thường, số, và ký tự đặc biệt
 * @param {string} str - Password cần kiểm tra
 * @returns {boolean} - True nếu password mạnh
 * @throws {Error} - Nếu input không phải string
 */
function isStrongPassword(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }
  const hasMinLength = str.length >= 8;
  const hasUpperCase = /[A-Z]/.test(str);
  const hasLowerCase = /[a-z]/.test(str);
  const hasNumber = /\d/.test(str);
  const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(str);

  return hasMinLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
}

/**
 * Kiểm tra credit card hợp lệ bằng thuật toán Luhn
 * @param {string} str - Credit card number
 * @returns {boolean} - True nếu credit card hợp lệ
 * @throws {Error} - Nếu input không phải string
 */
function isCreditCard(str) {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }

  // Loại bỏ khoảng trắng
  const cardNumber = str.replace(/\s/g, '');

  // Kiểm tra chỉ chứa số
  if (!/^\d+$/.test(cardNumber)) {
    return false;
  }

  // Kiểm tra độ dài (13-19 chữ số)
  if (cardNumber.length < 13 || cardNumber.length > 19) {
    return false;
  }

  // Áp dụng Luhn algorithm
  let sum = 0;
  let isEven = false;

  for (let i = cardNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNumber[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Kiểm tra date hợp lệ
 * @param {string} str - Date string cần kiểm tra
 * @param {string} format - Format của date (yyyy-MM-dd, dd/MM/yyyy, MM/dd/yyyy)
 * @returns {boolean} - True nếu date hợp lệ
 * @throws {Error} - Nếu input không hợp lệ
 */
function isDate(str, format = 'yyyy-MM-dd') {
  if (typeof str !== 'string') {
    throw new Error('Input phải là một chuỗi');
  }

  if (typeof format !== 'string') {
    throw new Error('Format phải là một chuỗi');
  }

  let regexPattern;
  let validator;

  if (format === 'yyyy-MM-dd') {
    regexPattern = /^\d{4}-\d{2}-\d{2}$/;
    validator = (str) => {
      const [year, month, day] = str.split('-').map(Number);
      // Validate month và day
      if (month < 1 || month > 12 || day < 1 || day > 31) return false;
      // Validate actual date
      const date = new Date(year, month - 1, day);
      return date instanceof Date && !isNaN(date) && 
             date.getFullYear() === year && 
             date.getMonth() === month - 1 && 
             date.getDate() === day;
    };
  } else if (format === 'dd/MM/yyyy') {
    regexPattern = /^\d{2}\/\d{2}\/\d{4}$/;
    validator = (str) => {
      const [day, month, year] = str.split('/').map(Number);
      // Validate month và day
      if (month < 1 || month > 12 || day < 1 || day > 31) return false;
      // Validate actual date
      const date = new Date(year, month - 1, day);
      return date instanceof Date && !isNaN(date) && 
             date.getFullYear() === year && 
             date.getMonth() === month - 1 && 
             date.getDate() === day;
    };
  } else if (format === 'MM/dd/yyyy') {
    regexPattern = /^\d{2}\/\d{2}\/\d{4}$/;
    validator = (str) => {
      const [month, day, year] = str.split('/').map(Number);
      // Validate month và day
      if (month < 1 || month > 12 || day < 1 || day > 31) return false;
      // Validate actual date
      const date = new Date(year, month - 1, day);
      return date instanceof Date && !isNaN(date) && 
             date.getFullYear() === year && 
             date.getMonth() === month - 1 && 
             date.getDate() === day;
    };
  } else {
    throw new Error('Format không được hỗ trợ');
  }

  if (!regexPattern.test(str)) {
    return false;
  }

  return validator(str);
}

module.exports = {
  isEmail,
  isURL,
  isPhoneVN,
  isStrongPassword,
  isCreditCard,
  isDate
};
