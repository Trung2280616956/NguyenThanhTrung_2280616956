/**
 * Bài 6.1: Custom Errors
 * Tạo custom error classes và xử lý chúng
 */

/**
 * Custom error class cho validation errors
 */
class ValidationError extends Error {
  constructor(message, field = null) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
    this.timestamp = new Date();
  }
}

/**
 * Custom error class cho network errors
 */
class NetworkError extends Error {
  constructor(message, statusCode = null, url = null) {
    super(message);
    this.name = 'NetworkError';
    this.statusCode = statusCode;
    this.url = url;
    this.timestamp = new Date();
  }
}

/**
 * Custom error class cho authentication errors
 */
class AuthenticationError extends Error {
  constructor(message, reason = null) {
    super(message);
    this.name = 'AuthenticationError';
    this.reason = reason;
    this.timestamp = new Date();
  }
}

/**
 * Custom error class cho authorization errors
 */
class AuthorizationError extends Error {
  constructor(message, requiredRole = null) {
    super(message);
    this.name = 'AuthorizationError';
    this.requiredRole = requiredRole;
    this.timestamp = new Date();
  }
}

/**
 * Custom error class cho database errors
 */
class DatabaseError extends Error {
  constructor(message, query = null) {
    super(message);
    this.name = 'DatabaseError';
    this.query = query;
    this.timestamp = new Date();
  }
}

/**
 * Validate user object
 * @param {Object} user - User object to validate
 * @throws {ValidationError} Nếu validation fail
 * @returns {boolean} True nếu valid
 */
function validateUser(user) {
  if (!user || typeof user !== 'object') {
    throw new ValidationError('User phải là object', 'user');
  }

  if (!user.name || typeof user.name !== 'string' || user.name.trim().length === 0) {
    throw new ValidationError('Name không được rỗng', 'name');
  }

  if (user.name.length < 2 || user.name.length > 50) {
    throw new ValidationError('Name phải từ 2-50 ký tự', 'name');
  }

  if (!user.email || !isValidEmail(user.email)) {
    throw new ValidationError('Email không hợp lệ', 'email');
  }

  if (!user.age || typeof user.age !== 'number' || user.age < 18 || user.age > 120) {
    throw new ValidationError('Age phải từ 18-120', 'age');
  }

  if (user.phone && !isValidPhone(user.phone)) {
    throw new ValidationError('Phone không hợp lệ', 'phone');
  }

  return true;
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone format
 * @param {string} phone - Phone to validate
 * @returns {boolean}
 */
function isValidPhone(phone) {
  const phoneRegex = /^(\+84|0)[0-9]{9,10}$/;
  return phoneRegex.test(phone);
}

/**
 * Handle error dựa trên loại error
 * @param {Error} error - Error to handle
 * @returns {Object} Error info object
 */
function handleError(error) {
  const errorInfo = {
    name: error.name,
    message: error.message,
    timestamp: error.timestamp || new Date()
  };

  if (error instanceof ValidationError) {
    errorInfo.type = 'VALIDATION_ERROR';
    errorInfo.field = error.field;
    errorInfo.statusCode = 400;
    errorInfo.action = `Vui lòng kiểm tra lại trường ${error.field}`;
  } else if (error instanceof NetworkError) {
    errorInfo.type = 'NETWORK_ERROR';
    errorInfo.statusCode = error.statusCode;
    errorInfo.url = error.url;
    errorInfo.action = 'Vui lòng kiểm tra kết nối mạng và thử lại';
    errorInfo.retryable = true;
  } else if (error instanceof AuthenticationError) {
    errorInfo.type = 'AUTHENTICATION_ERROR';
    errorInfo.statusCode = 401;
    errorInfo.reason = error.reason;
    errorInfo.action = 'Vui lòng đăng nhập lại';
  } else if (error instanceof AuthorizationError) {
    errorInfo.type = 'AUTHORIZATION_ERROR';
    errorInfo.statusCode = 403;
    errorInfo.requiredRole = error.requiredRole;
    errorInfo.action = `Bạn cần quyền: ${error.requiredRole}`;
  } else if (error instanceof DatabaseError) {
    errorInfo.type = 'DATABASE_ERROR';
    errorInfo.statusCode = 500;
    errorInfo.query = error.query;
    errorInfo.action = 'Có lỗi xảy ra, vui lòng thử lại sau';
  } else {
    errorInfo.type = 'UNKNOWN_ERROR';
    errorInfo.statusCode = 500;
    errorInfo.action = 'Có lỗi không xác định xảy ra';
  }

  return errorInfo;
}

/**
 * Safe wrapper để validate multiple values
 * @param {Object} validations - Object chứa validation rules
 * @throws {ValidationError} Nếu một validation fail
 * @returns {Object} Validated data
 */
function validateMultiple(validations) {
  const errors = [];

  Object.entries(validations).forEach(([field, validator]) => {
    try {
      validator();
    } catch (error) {
      if (error instanceof ValidationError) {
        errors.push({ field, message: error.message });
      }
    }
  });

  if (errors.length > 0) {
    const errorMessage = errors.map(e => `${e.field}: ${e.message}`).join('; ');
    throw new ValidationError(errorMessage, 'multiple');
  }

  return true;
}

/**
 * Create custom error từ API response
 * @param {Object} response - API response
 * @returns {Error}
 */
function createErrorFromResponse(response) {
  if (!response.statusCode) {
    return new Error('Lỗi không xác định');
  }

  switch (response.statusCode) {
    case 400:
      return new ValidationError(response.message || 'Dữ liệu không hợp lệ', response.field);
    case 401:
      return new AuthenticationError(response.message || 'Chưa xác thực');
    case 403:
      return new AuthorizationError(response.message || 'Không có quyền truy cập');
    case 404:
      return new Error('Không tìm thấy');
    case 500:
      return new DatabaseError(response.message || 'Lỗi server');
    default:
      return new NetworkError(response.message || 'Lỗi mạng', response.statusCode);
  }
}

module.exports = {
  ValidationError,
  NetworkError,
  AuthenticationError,
  AuthorizationError,
  DatabaseError,
  validateUser,
  isValidEmail,
  isValidPhone,
  handleError,
  validateMultiple,
  createErrorFromResponse
};
