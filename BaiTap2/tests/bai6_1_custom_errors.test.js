/**
 * Unit Tests cho Bài 6.1: Custom Errors
 */

const {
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
} = require('../src/bai6_1_custom_errors');

describe('Bài 6.1: Custom Errors', () => {

  describe('ValidationError', () => {
    test('Tạo ValidationError với message và field', () => {
      const error = new ValidationError('Name không hợp lệ', 'name');
      expect(error.name).toBe('ValidationError');
      expect(error.message).toBe('Name không hợp lệ');
      expect(error.field).toBe('name');
      expect(error).toBeInstanceOf(Error);
    });

    test('ValidationError có timestamp', () => {
      const error = new ValidationError('Test');
      expect(error.timestamp).toBeInstanceOf(Date);
    });

    test('Field là optional', () => {
      const error = new ValidationError('Test');
      expect(error.field).toBeNull();
    });
  });

  describe('NetworkError', () => {
    test('Tạo NetworkError với message, statusCode, url', () => {
      const error = new NetworkError('Connection failed', 500, 'https://api.example.com');
      expect(error.name).toBe('NetworkError');
      expect(error.statusCode).toBe(500);
      expect(error.url).toBe('https://api.example.com');
    });

    test('NetworkError có timestamp', () => {
      const error = new NetworkError('Test');
      expect(error.timestamp).toBeInstanceOf(Date);
    });
  });

  describe('AuthenticationError', () => {
    test('Tạo AuthenticationError với message và reason', () => {
      const error = new AuthenticationError('Authentication failed', 'Invalid token');
      expect(error.name).toBe('AuthenticationError');
      expect(error.reason).toBe('Invalid token');
    });

    test('Reason là optional', () => {
      const error = new AuthenticationError('Test');
      expect(error.reason).toBeNull();
    });
  });

  describe('AuthorizationError', () => {
    test('Tạo AuthorizationError với requiredRole', () => {
      const error = new AuthorizationError('Access denied', 'ADMIN');
      expect(error.name).toBe('AuthorizationError');
      expect(error.requiredRole).toBe('ADMIN');
    });
  });

  describe('DatabaseError', () => {
    test('Tạo DatabaseError với query', () => {
      const error = new DatabaseError('Query failed', 'SELECT * FROM users');
      expect(error.name).toBe('DatabaseError');
      expect(error.query).toBe('SELECT * FROM users');
    });
  });

  describe('validateUser', () => {
    const validUser = {
      name: 'John Doe',
      email: 'john@example.com',
      age: 30,
      phone: '0912345678'
    };

    test('Return true với user hợp lệ', () => {
      expect(validateUser(validUser)).toBe(true);
    });

    test('Throw ValidationError khi user không phải object', () => {
      expect(() => validateUser(null)).toThrow(ValidationError);
      expect(() => validateUser('string')).toThrow(ValidationError);
    });

    test('Throw ValidationError khi name rỗng', () => {
      expect(() => validateUser({ ...validUser, name: '' })).toThrow(ValidationError);
      expect(() => validateUser({ ...validUser, name: '   ' })).toThrow(ValidationError);
    });

    test('Throw ValidationError khi name quá ngắn hoặc dài', () => {
      expect(() => validateUser({ ...validUser, name: 'A' })).toThrow(ValidationError);
      expect(() => validateUser({ ...validUser, name: 'A'.repeat(51) })).toThrow(ValidationError);
    });

    test('Throw ValidationError khi email không hợp lệ', () => {
      expect(() => validateUser({ ...validUser, email: 'invalid' })).toThrow(ValidationError);
      expect(() => validateUser({ ...validUser, email: '' })).toThrow(ValidationError);
    });

    test('Throw ValidationError khi age không hợp lệ', () => {
      expect(() => validateUser({ ...validUser, age: 17 })).toThrow(ValidationError);
      expect(() => validateUser({ ...validUser, age: 121 })).toThrow(ValidationError);
      expect(() => validateUser({ ...validUser, age: 'not a number' })).toThrow(ValidationError);
    });

    test('Throw ValidationError khi phone không hợp lệ', () => {
      expect(() => validateUser({ ...validUser, phone: '123456' })).toThrow(ValidationError);
    });

    test('Phone là optional', () => {
      const userWithoutPhone = { ...validUser };
      delete userWithoutPhone.phone;
      expect(validateUser(userWithoutPhone)).toBe(true);
    });

    test('Error message chứa field name', () => {
      try {
        validateUser({ ...validUser, age: 17 });
      } catch (error) {
        expect(error.field).toBe('age');
      }
    });
  });

  describe('isValidEmail', () => {
    test('Email hợp lệ', () => {
      expect(isValidEmail('user@example.com')).toBe(true);
      expect(isValidEmail('test.user@domain.co.uk')).toBe(true);
    });

    test('Email không hợp lệ', () => {
      expect(isValidEmail('invalid')).toBe(false);
      expect(isValidEmail('user@')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
    });
  });

  describe('isValidPhone', () => {
    test('Phone hợp lệ (VN format)', () => {
      expect(isValidPhone('0912345678')).toBe(true);
      expect(isValidPhone('+84912345678')).toBe(true);
    });

    test('Phone không hợp lệ', () => {
      expect(isValidPhone('123456')).toBe(false);
      expect(isValidPhone('0912')).toBe(false);
    });
  });

  describe('handleError', () => {
    test('Handle ValidationError', () => {
      const error = new ValidationError('Invalid name', 'name');
      const result = handleError(error);
      expect(result.type).toBe('VALIDATION_ERROR');
      expect(result.statusCode).toBe(400);
      expect(result.field).toBe('name');
    });

    test('Handle NetworkError', () => {
      const error = new NetworkError('Connection failed', 500, 'https://api.example.com');
      const result = handleError(error);
      expect(result.type).toBe('NETWORK_ERROR');
      expect(result.statusCode).toBe(500);
      expect(result.retryable).toBe(true);
    });

    test('Handle AuthenticationError', () => {
      const error = new AuthenticationError('Not authenticated');
      const result = handleError(error);
      expect(result.type).toBe('AUTHENTICATION_ERROR');
      expect(result.statusCode).toBe(401);
    });

    test('Handle AuthorizationError', () => {
      const error = new AuthorizationError('Access denied', 'ADMIN');
      const result = handleError(error);
      expect(result.type).toBe('AUTHORIZATION_ERROR');
      expect(result.statusCode).toBe(403);
    });

    test('Handle DatabaseError', () => {
      const error = new DatabaseError('Query failed');
      const result = handleError(error);
      expect(result.type).toBe('DATABASE_ERROR');
      expect(result.statusCode).toBe(500);
    });

    test('Handle unknown error', () => {
      const error = new Error('Unknown error');
      const result = handleError(error);
      expect(result.type).toBe('UNKNOWN_ERROR');
      expect(result.statusCode).toBe(500);
    });

    test('Result có action message', () => {
      const error = new ValidationError('Test', 'field');
      const result = handleError(error);
      expect(result.action).toBeDefined();
      expect(result.action).toBeTruthy();
    });

    test('Result có timestamp', () => {
      const error = new ValidationError('Test');
      const result = handleError(error);
      expect(result.timestamp).toBeDefined();
    });
  });

  describe('validateMultiple', () => {
    test('Pass khi tất cả validation thành công', () => {
      const validations = {
        name: () => {
          if (!name) throw new ValidationError('Name required', 'name');
        },
        email: () => {
          if (!email) throw new ValidationError('Email required', 'email');
        }
      };
      const name = 'John';
      const email = 'john@example.com';
      expect(validateMultiple(validations)).toBe(true);
    });

    test('Throw ValidationError khi một validation fail', () => {
      const validations = {
        name: () => {
          throw new ValidationError('Name required', 'name');
        }
      };
      expect(() => validateMultiple(validations)).toThrow(ValidationError);
    });

    test('Collect tất cả errors', () => {
      const validations = {
        name: () => {
          throw new ValidationError('Name required', 'name');
        },
        email: () => {
          throw new ValidationError('Email required', 'email');
        }
      };
      try {
        validateMultiple(validations);
      } catch (error) {
        expect(error.message).toContain('name');
        expect(error.message).toContain('email');
      }
    });
  });

  describe('createErrorFromResponse', () => {
    test('Create ValidationError từ 400 response', () => {
      const response = { statusCode: 400, message: 'Invalid input', field: 'email' };
      const error = createErrorFromResponse(response);
      expect(error).toBeInstanceOf(ValidationError);
    });

    test('Create AuthenticationError từ 401 response', () => {
      const response = { statusCode: 401, message: 'Not authenticated' };
      const error = createErrorFromResponse(response);
      expect(error).toBeInstanceOf(AuthenticationError);
    });

    test('Create AuthorizationError từ 403 response', () => {
      const response = { statusCode: 403, message: 'Forbidden' };
      const error = createErrorFromResponse(response);
      expect(error).toBeInstanceOf(AuthorizationError);
    });

    test('Create DatabaseError từ 500 response', () => {
      const response = { statusCode: 500, message: 'Server error' };
      const error = createErrorFromResponse(response);
      expect(error).toBeInstanceOf(DatabaseError);
    });

    test('Create generic error khi không có statusCode', () => {
      const response = { message: 'Unknown error' };
      const error = createErrorFromResponse(response);
      expect(error).toBeInstanceOf(Error);
    });
  });

});
