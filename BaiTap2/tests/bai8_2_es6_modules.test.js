/**
 * Tests cho bai8_2_es6_modules/
 * Kiểm tra ES6 Modules - Math, String, Array utilities
 */

const mathUtils = require('../src/bai8_2_es6_modules/mathUtils.js');
const stringUtils = require('../src/bai8_2_es6_modules/stringUtils.js');
const arrayUtils = require('../src/bai8_2_es6_modules/arrayUtils.js');
const constants = require('../src/bai8_2_es6_modules/constants.js');

describe('Bài 8.2: ES6 Modules', () => {
  describe('Math Utils - Phép tính cơ bản', () => {
    test('Nên cộng hai số', () => {
      expect(mathUtils.add(5, 3)).toBe(8);
    });

    test('Nên trừ hai số', () => {
      expect(mathUtils.subtract(10, 3)).toBe(7);
    });

    test('Nên nhân hai số', () => {
      expect(mathUtils.multiply(4, 5)).toBe(20);
    });

    test('Nên chia hai số', () => {
      expect(mathUtils.divide(10, 2)).toBe(5);
    });

    test('Nên ném lỗi khi chia cho 0', () => {
      expect(() => mathUtils.divide(5, 0)).toThrow('Cannot divide by zero');
    });
  });

  describe('Math Utils - Hàm nâng cao', () => {
    test('Nên tính lũy thừa', () => {
      expect(mathUtils.power(2, 3)).toBe(8);
    });

    test('Nên tính giai thừa', () => {
      expect(mathUtils.factorial(5)).toBe(120);
    });

    test('Nên ném lỗi với giai thừa số âm', () => {
      expect(() => mathUtils.factorial(-1)).toThrow('Factorial of negative number is undefined');
    });

    test('Nên tính GCD', () => {
      expect(mathUtils.gcd(48, 18)).toBe(6);
    });

    test('Nên tính LCM', () => {
      expect(mathUtils.lcm(12, 18)).toBe(36);
    });
  });

  describe('String Utils - Chuyển đổi format', () => {
    test('Nên chuyển thành Title Case', () => {
      expect(stringUtils.titleCase('hello world')).toBe('Hello World');
    });

    test('Nên chuyển thành camelCase', () => {
      expect(stringUtils.camelCase('hello world')).toBe('helloWorld');
    });

    test('Nên chuyển thành snake_case', () => {
      expect(stringUtils.snakeCase('helloWorld')).toBe('hello_world');
    });

    test('Nên chuyển thành kebab-case', () => {
      expect(stringUtils.kebabCase('helloWorld')).toBe('hello-world');
    });
  });

  describe('String Utils - Xử lý chuỗi', () => {
    test('Nên đảo ngược chuỗi', () => {
      expect(stringUtils.reverse('hello')).toBe('olleh');
    });

    test('Nên kiểm tra palindrome', () => {
      expect(stringUtils.isPalindrome('racecar')).toBe(true);
    });

    test('Nên đếm số từ', () => {
      expect(stringUtils.wordCount('hello world test')).toBe(3);
    });

    test('Nên cắt ngắn chuỗi', () => {
      expect(stringUtils.truncate('hello world', 8)).toBe('hello...');
    });

    test('Nên tạo slug', () => {
      expect(stringUtils.slugify('Hello World!')).toBe('hello-world');
    });
  });

  describe('Array Utils - Thao tác cơ bản', () => {
    test('Nên lấy phần tử đầu', () => {
      expect(arrayUtils.first([1, 2, 3])).toBe(1);
    });

    test('Nên lấy phần tử cuối', () => {
      expect(arrayUtils.last([1, 2, 3])).toBe(3);
    });

    test('Nên loại bỏ duplicates', () => {
      expect(arrayUtils.unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });

    test('Nên flatten array', () => {
      expect(arrayUtils.flatten([1, [2, 3], [4, [5]]])).toEqual([1, 2, 3, 4, 5]);
    });

    test('Nên chia array thành chunks', () => {
      expect(arrayUtils.chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });
  });

  describe('Array Utils - Thống kê và tìm kiếm', () => {
    test('Nên tính tổng', () => {
      expect(arrayUtils.sum([1, 2, 3, 4])).toBe(10);
    });

    test('Nên tính trung bình', () => {
      expect(arrayUtils.average([2, 4, 6])).toBe(4);
    });

    test('Nên tìm max', () => {
      expect(arrayUtils.max([3, 1, 4, 1, 5])).toBe(5);
    });

    test('Nên tìm min', () => {
      expect(arrayUtils.min([3, 1, 4, 1, 5])).toBe(1);
    });
  });

  describe('Array Utils - Phép toán set', () => {
    test('Nên tìm giao của hai mảng', () => {
      expect(arrayUtils.intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    });

    test('Nên tìm hiệu của hai mảng', () => {
      expect(arrayUtils.difference([1, 2, 3], [2, 3, 4])).toEqual([1]);
    });

    test('Nên tìm hợp của hai mảng', () => {
      expect(arrayUtils.union([1, 2, 3], [2, 3, 4])).toEqual(expect.arrayContaining([1, 2, 3, 4]));
    });

    test('Nên nhóm array theo key', () => {
      const arr = [
        { type: 'a', val: 1 },
        { type: 'b', val: 2 },
        { type: 'a', val: 3 }
      ];
      const grouped = arrayUtils.groupBy(arr, 'type');
      expect(grouped.a.length).toBe(2);
      expect(grouped.b.length).toBe(1);
    });
  });

  describe('Array Utils - Phép zip', () => {
    test('Nên zip nhiều arrays', () => {
      expect(arrayUtils.zip([1, 2], ['a', 'b'])).toEqual([[1, 'a'], [2, 'b']]);
    });

    test('Nên zip arrays có độ dài khác nhau', () => {
      expect(arrayUtils.zip([1, 2, 3], ['a', 'b'])).toEqual([[1, 'a'], [2, 'b'], [3, undefined]]);
    });
  });

  describe('Constants - Các hằng số', () => {
    test('Nên có hằng số PI', () => {
      expect(constants.PI).toBe(Math.PI);
    });

    test('Nên có hằng số E', () => {
      expect(constants.E).toBe(Math.E);
    });

    test('Nên có Golden Ratio', () => {
      expect(constants.GOLDEN_RATIO).toBeCloseTo((1 + Math.sqrt(5)) / 2, 5);
    });

    test('Nên có HTTP status codes', () => {
      expect(constants.HTTP_STATUS.OK).toBe(200);
      expect(constants.HTTP_STATUS.NOT_FOUND).toBe(404);
    });

    test('Nên có time constants', () => {
      expect(constants.TIME.SECOND).toBe(1000);
      expect(constants.TIME.MINUTE).toBe(60000);
    });
  });

  describe('Array Utils - Shuffle và sample', () => {
    test('Nên shuffle array', () => {
      const arr = [1, 2, 3, 4, 5];
      const shuffled = arrayUtils.shuffle(arr);
      expect(shuffled).toHaveLength(5);
      expect(shuffled).toEqual(expect.arrayContaining(arr));
    });

    test('Nên lấy sample từ array', () => {
      const arr = [1, 2, 3, 4, 5];
      const sample = arrayUtils.sample(arr);
      expect(arr).toContain(sample);
    });

    test('Nên lấy nhiều samples', () => {
      const arr = [1, 2, 3, 4, 5];
      const samples = arrayUtils.sampleMany(arr, 3);
      expect(samples).toHaveLength(3);
      expect(samples).toEqual(expect.arrayContaining(samples));
    });
  });
});
