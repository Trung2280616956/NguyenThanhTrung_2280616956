/**
 * Unit tests cho Validator Module
 * Kiểm tra các chức năng xác thực dữ liệu
 */

const validator = require('../src/bai1_3_validator_module');

describe('Validator Module', () => {
  describe('isEmail()', () => {
    it('kiểm tra email hợp lệ', () => {
      expect(validator.isEmail('user@example.com')).toBe(true);
      expect(validator.isEmail('test.email@domain.co.uk')).toBe(true);
      expect(validator.isEmail('name+tag@gmail.com')).toBe(true);
    });

    it('bác bỏ email không hợp lệ', () => {
      expect(validator.isEmail('invalidemail')).toBe(false);
      expect(validator.isEmail('user@')).toBe(false);
      expect(validator.isEmail('@example.com')).toBe(false);
      expect(validator.isEmail('user @example.com')).toBe(false);
      expect(validator.isEmail('user@example')).toBe(false);
    });

    it('bác bỏ email rỗng', () => {
      expect(validator.isEmail('')).toBe(false);
    });

    it('bác bỏ email với khoảng trắng', () => {
      expect(validator.isEmail('user @example.com')).toBe(false);
      expect(validator.isEmail(' user@example.com')).toBe(false);
    });

    it('throw error nếu input không phải string', () => {
      expect(() => validator.isEmail(123)).toThrow('Input phải là một chuỗi');
      expect(() => validator.isEmail(null)).toThrow('Input phải là một chuỗi');
      expect(() => validator.isEmail(undefined)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('isURL()', () => {
    it('kiểm tra URL hợp lệ', () => {
      expect(validator.isURL('https://example.com')).toBe(true);
      expect(validator.isURL('http://www.example.com')).toBe(true);
      expect(validator.isURL('https://example.com/path')).toBe(true);
      expect(validator.isURL('https://example.com:8080')).toBe(true);
    });

    it('bác bỏ URL không hợp lệ', () => {
      expect(validator.isURL('notaurl')).toBe(false);
      expect(validator.isURL('example.com')).toBe(false);
    });

    it('bác bỏ URL rỗng', () => {
      expect(validator.isURL('')).toBe(false);
    });

    it('throw error nếu input không phải string', () => {
      expect(() => validator.isURL(123)).toThrow('Input phải là một chuỗi');
      expect(() => validator.isURL(null)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('isPhoneVN()', () => {
    it('kiểm tra số điện thoại Việt Nam hợp lệ', () => {
      expect(validator.isPhoneVN('0123456789')).toBe(true);
      expect(validator.isPhoneVN('0987654321')).toBe(true);
      expect(validator.isPhoneVN('0333333333')).toBe(true);
    });

    it('bác bỏ số điện thoại không bắt đầu bằng 0', () => {
      expect(validator.isPhoneVN('1234567890')).toBe(false);
      expect(validator.isPhoneVN('123456789')).toBe(false);
    });

    it('bác bỏ số điện thoại quá ngắn', () => {
      expect(validator.isPhoneVN('012345678')).toBe(false);
      expect(validator.isPhoneVN('0')).toBe(false);
    });

    it('bác bỏ số điện thoại quá dài', () => {
      expect(validator.isPhoneVN('01234567890')).toBe(false);
    });

    it('bác bỏ số điện thoại chứa ký tự không phải số', () => {
      expect(validator.isPhoneVN('012345678a')).toBe(false);
      expect(validator.isPhoneVN('0123-456-789')).toBe(false);
    });

    it('bác bỏ chuỗi rỗng', () => {
      expect(validator.isPhoneVN('')).toBe(false);
    });

    it('throw error nếu input không phải string', () => {
      expect(() => validator.isPhoneVN(123)).toThrow('Input phải là một chuỗi');
      expect(() => validator.isPhoneVN(null)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('isStrongPassword()', () => {
    it('kiểm tra password mạnh', () => {
      expect(validator.isStrongPassword('StrongPass1!')).toBe(true);
      expect(validator.isStrongPassword('MyPassword123@')).toBe(true);
      expect(validator.isStrongPassword('TestPass456#')).toBe(true);
    });

    it('bác bỏ password quá ngắn', () => {
      expect(validator.isStrongPassword('Pass1!')).toBe(false);
      expect(validator.isStrongPassword('Foo1!')).toBe(false);
    });

    it('bác bỏ password không chứa chữ hoa', () => {
      expect(validator.isStrongPassword('password123!')).toBe(false);
    });

    it('bác bỏ password không chứa chữ thường', () => {
      expect(validator.isStrongPassword('PASSWORD123!')).toBe(false);
    });

    it('bác bỏ password không chứa số', () => {
      expect(validator.isStrongPassword('StrongPass!')).toBe(false);
    });

    it('bác bỏ password không chứa ký tự đặc biệt', () => {
      expect(validator.isStrongPassword('StrongPass1')).toBe(false);
    });

    it('bác bỏ password rỗng', () => {
      expect(validator.isStrongPassword('')).toBe(false);
    });

    it('throw error nếu input không phải string', () => {
      expect(() => validator.isStrongPassword(123)).toThrow('Input phải là một chuỗi');
      expect(() => validator.isStrongPassword(null)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('isCreditCard()', () => {
    it('kiểm tra credit card hợp lệ (Visa - 16 chữ số)', () => {
      // 4532015112830366 - Test Visa number
      expect(validator.isCreditCard('4532015112830366')).toBe(true);
    });

    it('kiểm tra credit card hợp lệ với khoảng trắng', () => {
      expect(validator.isCreditCard('4532 0151 1283 0366')).toBe(true);
    });

    it('bác bỏ credit card quá ngắn', () => {
      expect(validator.isCreditCard('123456789')).toBe(false);
    });

    it('bác bỏ credit card quá dài', () => {
      expect(validator.isCreditCard('12345678901234567890')).toBe(false);
    });

    it('bác bỏ credit card chứa ký tự không phải số', () => {
      expect(validator.isCreditCard('4532-0151-1283-036a')).toBe(false);
      expect(validator.isCreditCard('453201511283036X')).toBe(false);
    });

    it('bác bỏ credit card không hợp lệ (Luhn algorithm)', () => {
      expect(validator.isCreditCard('4532015112830367')).toBe(false);
      expect(validator.isCreditCard('1234567890123456')).toBe(false);
    });

    it('bác bỏ chuỗi rỗng', () => {
      expect(validator.isCreditCard('')).toBe(false);
    });

    it('throw error nếu input không phải string', () => {
      expect(() => validator.isCreditCard(123)).toThrow('Input phải là một chuỗi');
      expect(() => validator.isCreditCard(null)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('isDate()', () => {
    describe('định dạng yyyy-MM-dd (mặc định)', () => {
      it('kiểm tra date hợp lệ', () => {
        expect(validator.isDate('2024-01-15')).toBe(true);
        expect(validator.isDate('2020-12-31')).toBe(true);
        expect(validator.isDate('1999-01-01')).toBe(true);
      });

      it('bác bỏ date không hợp lệ', () => {
        expect(validator.isDate('2024-13-01')).toBe(false);
        expect(validator.isDate('2024-01-32')).toBe(false);
        expect(validator.isDate('2024-02-30')).toBe(false);
      });

      it('bác bỏ định dạng sai', () => {
        expect(validator.isDate('01-01-2024')).toBe(false);
        expect(validator.isDate('2024/01/01')).toBe(false);
        expect(validator.isDate('01/01/2024')).toBe(false);
      });

      it('bác bỏ chuỗi rỗng', () => {
        expect(validator.isDate('')).toBe(false);
      });
    });

    describe('định dạng dd/MM/yyyy', () => {
      it('kiểm tra date hợp lệ', () => {
        expect(validator.isDate('15/01/2024', 'dd/MM/yyyy')).toBe(true);
        expect(validator.isDate('31/12/2020', 'dd/MM/yyyy')).toBe(true);
      });

      it('bác bỏ date không hợp lệ', () => {
        expect(validator.isDate('32/01/2024', 'dd/MM/yyyy')).toBe(false);
        expect(validator.isDate('15/13/2024', 'dd/MM/yyyy')).toBe(false);
      });
    });

    describe('định dạng MM/dd/yyyy', () => {
      it('kiểm tra date hợp lệ', () => {
        expect(validator.isDate('01/15/2024', 'MM/dd/yyyy')).toBe(true);
        expect(validator.isDate('12/31/2020', 'MM/dd/yyyy')).toBe(true);
      });

      it('bác bỏ date không hợp lệ', () => {
        expect(validator.isDate('13/15/2024', 'MM/dd/yyyy')).toBe(false);
        expect(validator.isDate('01/32/2024', 'MM/dd/yyyy')).toBe(false);
      });
    });

    it('throw error nếu format không được hỗ trợ', () => {
      expect(() => validator.isDate('2024-01-15', 'yyyy/MM/dd')).toThrow('Format không được hỗ trợ');
      expect(() => validator.isDate('2024-01-15', 'invalid')).toThrow('Format không được hỗ trợ');
    });

    it('throw error nếu input string không phải string', () => {
      expect(() => validator.isDate(123)).toThrow('Input phải là một chuỗi');
      expect(() => validator.isDate(null)).toThrow('Input phải là một chuỗi');
    });

    it('throw error nếu format không phải string', () => {
      expect(() => validator.isDate('2024-01-15', 123)).toThrow('Format phải là một chuỗi');
      expect(() => validator.isDate('2024-01-15', null)).toThrow('Format phải là một chuỗi');
    });
  });

  describe('Edge cases cho tất cả functions', () => {
    it('kiểm tra null, undefined, boolean inputs', () => {
      const testFunctions = [
        () => validator.isEmail(null),
        () => validator.isURL(undefined),
        () => validator.isPhoneVN(true),
        () => validator.isStrongPassword(false),
        () => validator.isCreditCard([]),
      ];

      testFunctions.forEach((fn) => {
        expect(fn).toThrow();
      });
    });

    it('kiểm tra object inputs', () => {
      const testFunctions = [
        () => validator.isEmail({}),
        () => validator.isURL({ url: 'test' }),
        () => validator.isPhoneVN(() => {}),
      ];

      testFunctions.forEach((fn) => {
        expect(fn).toThrow();
      });
    });
  });
});
