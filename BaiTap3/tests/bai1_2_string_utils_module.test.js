/**
 * Unit tests cho String Utils Module
 * Kiểm tra các chức năng xử lý chuỗi
 */

const stringUtils = require('../src/bai1_2_string_utils_module');

describe('String Utils Module', () => {
  describe('capitalize()', () => {
    it('viết hoa chữ cái đầu của chuỗi', () => {
      expect(stringUtils.capitalize('hello')).toBe('Hello');
      expect(stringUtils.capitalize('world')).toBe('World');
    });

    it('trả về chuỗi không thay đổi nếu chữ cái đầu đã viết hoa', () => {
      expect(stringUtils.capitalize('Hello')).toBe('Hello');
      expect(stringUtils.capitalize('WORLD')).toBe('WORLD');
    });

    it('xử lý chuỗi có nhiều từ', () => {
      expect(stringUtils.capitalize('hello world')).toBe('Hello world');
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.capitalize('')).toBe('');
    });

    it('xử lý chuỗi chỉ có một ký tự', () => {
      expect(stringUtils.capitalize('a')).toBe('A');
      expect(stringUtils.capitalize('Z')).toBe('Z');
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.capitalize(123)).toThrow('Input phải là một chuỗi');
      expect(() => stringUtils.capitalize(null)).toThrow('Input phải là một chuỗi');
      expect(() => stringUtils.capitalize(undefined)).toThrow('Input phải là một chuỗi');
      expect(() => stringUtils.capitalize({})).toThrow('Input phải là một chuỗi');
    });
  });

  describe('reverse()', () => {
    it('đảo ngược chuỗi đơn giản', () => {
      expect(stringUtils.reverse('hello')).toBe('olleh');
      expect(stringUtils.reverse('world')).toBe('dlrow');
    });

    it('đảo ngược chuỗi chứa khoảng trắng', () => {
      expect(stringUtils.reverse('hello world')).toBe('dlrow olleh');
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.reverse('')).toBe('');
    });

    it('xử lý chuỗi chỉ có một ký tự', () => {
      expect(stringUtils.reverse('a')).toBe('a');
    });

    it('xử lý chuỗi với ký tự đặc biệt', () => {
      expect(stringUtils.reverse('a!b@c#')).toBe('#c@b!a');
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.reverse(123)).toThrow('Input phải là một chuỗi');
      expect(() => stringUtils.reverse(null)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('countWords()', () => {
    it('đếm số từ trong chuỗi đơn giản', () => {
      expect(stringUtils.countWords('hello world')).toBe(2);
      expect(stringUtils.countWords('one')).toBe(1);
    });

    it('đếm số từ với nhiều khoảng trắng', () => {
      expect(stringUtils.countWords('hello  world   foo')).toBe(3);
    });

    it('xử lý chuỗi có khoảng trắng ở đầu và cuối', () => {
      expect(stringUtils.countWords('  hello world  ')).toBe(2);
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.countWords('')).toBe(0);
    });

    it('xử lý chuỗi chỉ có khoảng trắng', () => {
      expect(stringUtils.countWords('   ')).toBe(0);
    });

    it('đếm từ với các ký tự đặc biệt', () => {
      expect(stringUtils.countWords('hello, world! foo.')).toBe(3);
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.countWords(123)).toThrow('Input phải là một chuỗi');
      expect(() => stringUtils.countWords([])).toThrow('Input phải là một chuỗi');
    });
  });

  describe('isPalindrome()', () => {
    it('nhận dạng palindrome đơn giản', () => {
      expect(stringUtils.isPalindrome('race car')).toBe(true);
      expect(stringUtils.isPalindrome('madam')).toBe(true);
      expect(stringUtils.isPalindrome('a')).toBe(true);
    });

    it('nhập dạng palindrome với ký tự đặc biệt', () => {
      expect(stringUtils.isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
      expect(stringUtils.isPalindrome('race-car')).toBe(true);
    });

    it('nhận dạng không phải palindrome', () => {
      expect(stringUtils.isPalindrome('hello')).toBe(false);
      expect(stringUtils.isPalindrome('world')).toBe(false);
    });

    it('bỏ qua hoa/thường', () => {
      expect(stringUtils.isPalindrome('Racecar')).toBe(true);
      expect(stringUtils.isPalindrome('RaceCar')).toBe(true);
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.isPalindrome('')).toBe(true);
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.isPalindrome(123)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('truncate()', () => {
    it('cắt ngắn chuỗi dài hơn maxLength', () => {
      expect(stringUtils.truncate('hello world', 5)).toBe('hello...');
      expect(stringUtils.truncate('javascript', 4)).toBe('java...');
    });

    it('không cắt chuỗi nếu ngắn hơn maxLength', () => {
      expect(stringUtils.truncate('hello', 10)).toBe('hello');
      expect(stringUtils.truncate('hi', 5)).toBe('hi');
    });

    it('xử lý chuỗi bằng maxLength', () => {
      expect(stringUtils.truncate('hello', 5)).toBe('hello');
    });

    it('xử lý maxLength = 0', () => {
      expect(stringUtils.truncate('hello', 0)).toBe('...');
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.truncate('', 5)).toBe('');
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.truncate(123, 5)).toThrow('Input phải là một chuỗi');
    });

    it('throw error nếu maxLength không phải số dương', () => {
      expect(() => stringUtils.truncate('hello', -1)).toThrow('maxLength phải là một số dương');
      expect(() => stringUtils.truncate('hello', 'five')).toThrow('maxLength phải là một số dương');
      expect(() => stringUtils.truncate('hello', null)).toThrow('maxLength phải là một số dương');
    });
  });

  describe('slugify()', () => {
    it('chuyển chuỗi thành slug URL-friendly', () => {
      expect(stringUtils.slugify('hello world')).toBe('hello-world');
      expect(stringUtils.slugify('Hello World')).toBe('hello-world');
    });

    it('loại bỏ ký tự đặc biệt', () => {
      expect(stringUtils.slugify('hello! @world#')).toBe('hello-world');
      expect(stringUtils.slugify('test@email.com')).toBe('testemailcom');
    });

    it('thay thế nhiều khoảng trắng bằng một dấu gạch ngang', () => {
      expect(stringUtils.slugify('hello   world   foo')).toBe('hello-world-foo');
    });

    it('loại bỏ khoảng trắng ở đầu và cuối', () => {
      expect(stringUtils.slugify('  hello world  ')).toBe('hello-world');
    });

    it('loại bỏ dấu gạch ngang liên tiếp', () => {
      expect(stringUtils.slugify('hello---world')).toBe('hello-world');
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.slugify('')).toBe('');
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.slugify(123)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('camelCase()', () => {
    it('chuyển chuỗi thành camelCase', () => {
      expect(stringUtils.camelCase('hello world')).toBe('helloWorld');
      expect(stringUtils.camelCase('HELLO WORLD')).toBe('helloWorld');
    });

    it('xử lý chuỗi với nhiều từ', () => {
      expect(stringUtils.camelCase('hello world foo bar')).toBe('helloWorldFooBar');
    });

    it('xử lý chuỗi với một từ', () => {
      expect(stringUtils.camelCase('hello')).toBe('hello');
      expect(stringUtils.camelCase('HELLO')).toBe('hello');
    });

    it('loại bỏ khoảng trắng', () => {
      expect(stringUtils.camelCase('  hello   world  ')).toBe('helloWorld');
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.camelCase('')).toBe('');
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.camelCase(123)).toThrow('Input phải là một chuỗi');
    });
  });

  describe('snakeCase()', () => {
    it('chuyển chuỗi thành snake_case', () => {
      expect(stringUtils.snakeCase('hello world')).toBe('hello_world');
      expect(stringUtils.snakeCase('HELLO WORLD')).toBe('hello_world');
    });

    it('xử lý camelCase', () => {
      expect(stringUtils.snakeCase('helloWorld')).toBe('hello_world');
      expect(stringUtils.snakeCase('HelloWorld')).toBe('hello_world');
    });

    it('xử lý chuỗi với nhiều từ', () => {
      expect(stringUtils.snakeCase('hello world foo bar')).toBe('hello_world_foo_bar');
    });

    it('xử lý mixedCase', () => {
      expect(stringUtils.snakeCase('helloWorldFooBar')).toBe('hello_world_foo_bar');
    });

    it('xử lý chuỗi với một từ', () => {
      expect(stringUtils.snakeCase('hello')).toBe('hello');
    });

    it('xử lý chuỗi rỗng', () => {
      expect(stringUtils.snakeCase('')).toBe('');
    });

    it('throw error nếu input không phải string', () => {
      expect(() => stringUtils.snakeCase(123)).toThrow('Input phải là một chuỗi');
    });
  });
});
