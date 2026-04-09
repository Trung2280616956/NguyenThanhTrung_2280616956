/**
 * Unit Tests cho Bài 7.1: Destructuring
 */

const {
  extractUserInfo,
  swapValues,
  getFirstAndRest,
  getHeadAndTail,
  mergeObjects,
  removeProperty,
  removeProperties,
  renameProperties,
  destructureArray,
  getNestedValue
} = require('../src/bai7_1_destructuring');

describe('Bài 7.1: Destructuring', () => {

  describe('extractUserInfo', () => {
    test('Lấy thông tin user từ nested object', () => {
      const user = {
        name: 'John',
        age: 30,
        contact: { email: 'john@example.com', phone: '0912345678' },
        address: { city: 'Hanoi', country: 'Vietnam' }
      };
      const result = extractUserInfo(user);
      expect(result.name).toBe('John');
      expect(result.email).toBe('john@example.com');
      expect(result.city).toBe('Hanoi');
    });

    test('Xử lý default values khi missing', () => {
      const user = { name: 'Jane', age: 25 };
      const result = extractUserInfo(user);
      expect(result.email).toBe('N/A');
      expect(result.phone).toBe('N/A');
    });

    test('Throw error khi input không phải object', () => {
      expect(() => extractUserInfo(null)).toThrow('user phải là object');
    });
  });

  describe('swapValues', () => {
    test('Hoán đổi hai giá trị', () => {
      const [b, a] = swapValues(1, 2);
      expect(a).toBe(1);
      expect(b).toBe(2);
    });

    test('Hoán đổi strings', () => {
      const [b, a] = swapValues('hello', 'world');
      expect(a).toBe('hello');
      expect(b).toBe('world');
    });

    test('Hoán đổi objects', () => {
      const obj1 = { id: 1 };
      const obj2 = { id: 2 };
      const [b, a] = swapValues(obj1, obj2);
      expect(a).toBe(obj1);
      expect(b).toBe(obj2);
    });
  });

  describe('getFirstAndRest', () => {
    test('Lấy first và rest từ array', () => {
      const { first, rest } = getFirstAndRest([1, 2, 3, 4]);
      expect(first).toBe(1);
      expect(rest).toEqual([2, 3, 4]);
    });

    test('Array có 1 phần tử', () => {
      const { first, rest } = getFirstAndRest([42]);
      expect(first).toBe(42);
      expect(rest).toEqual([]);
    });

    test('Array rỗng', () => {
      const { first, rest } = getFirstAndRest([]);
      expect(first).toBeUndefined();
      expect(rest).toEqual([]);
    });

    test('Throw error khi input không phải array', () => {
      expect(() => getFirstAndRest(null)).toThrow('array phải là mảng');
    });
  });

  describe('getHeadAndTail', () => {
    test('Lấy head (n phần tử đầu) và tail', () => {
      const { head, tail } = getHeadAndTail([1, 2, 3, 4, 5], 2);
      expect(head).toEqual([1, 2]);
      expect(tail).toEqual([3, 4, 5]);
    });

    test('Mặc định n=1', () => {
      const { head, tail } = getHeadAndTail([1, 2, 3]);
      expect(head).toEqual([1]);
      expect(tail).toEqual([2, 3]);
    });
  });

  describe('mergeObjects', () => {
    test('Merge hai objects', () => {
      const obj1 = { a: 1, b: 2 };
      const obj2 = { c: 3 };
      const result = mergeObjects(obj1, obj2);
      expect(result).toEqual({ a: 1, b: 2, c: 3 });
    });

    test('Merge nhiều objects', () => {
      const result = mergeObjects({ a: 1 }, { b: 2 }, { c: 3 });
      expect(result).toEqual({ a: 1, b: 2, c: 3 });
    });

    test('Later values override earlier', () => {
      const result = mergeObjects({ a: 1 }, { a: 99 });
      expect(result.a).toBe(99);
    });
  });

  describe('removeProperty', () => {
    test('Xóa property khỏi object', () => {
      const obj = { a: 1, b: 2, c: 3 };
      const result = removeProperty(obj, 'b');
      expect(result).toEqual({ a: 1, c: 3 });
      expect(obj).toEqual({ a: 1, b: 2, c: 3 });
    });

    test('Xóa property không tồn tại', () => {
      const obj = { a: 1, b: 2 };
      const result = removeProperty(obj, 'z');
      expect(result).toEqual({ a: 1, b: 2 });
    });

    test('Throw error khi input không phải object', () => {
      expect(() => removeProperty(null, 'a')).toThrow('obj phải là object');
    });
  });

  describe('removeProperties', () => {
    test('Xóa nhiều properties', () => {
      const obj = { a: 1, b: 2, c: 3, d: 4 };
      const result = removeProperties(obj, ['b', 'd']);
      expect(result).toEqual({ a: 1, c: 3 });
    });

    test('Array rỗng', () => {
      const obj = { a: 1, b: 2 };
      const result = removeProperties(obj, []);
      expect(result).toEqual({ a: 1, b: 2 });
    });
  });

  describe('renameProperties', () => {
    test('Rename properties', () => {
      const obj = { firstName: 'John', lastName: 'Doe' };
      const result = renameProperties(obj, { firstName: 'name', lastName: 'surname' });
      expect(result).toEqual({ name: 'John', surname: 'Doe' });
    });

    test('Partial rename', () => {
      const obj = { a: 1, b: 2, c: 3 };
      const result = renameProperties(obj, { a: 'x' });
      expect(result).toEqual({ x: 1, b: 2, c: 3 });
    });
  });

  describe('destructureArray', () => {
    test('Destructure array với default', () => {
      const result = destructureArray([10, 20]);
      expect(result).toEqual({ a: 10, b: 20, c: 'default' });
    });

    test('Override default', () => {
      const result = destructureArray([10, 20, 30]);
      expect(result).toEqual({ a: 10, b: 20, c: 30 });
    });
  });

  describe('getNestedValue', () => {
    test('Lấy nested value với dot path', () => {
      const obj = { user: { profile: { name: 'John' } } };
      const result = getNestedValue(obj, 'user.profile.name');
      expect(result).toBe('John');
    });

    test('Trả về default khi path không tồn tại', () => {
      const obj = { user: { name: 'John' } };
      const result = getNestedValue(obj, 'user.profile.age', 'N/A');
      expect(result).toBe('N/A');
    });

    test('Xử lý null/undefined object', () => {
      expect(getNestedValue(null, 'a.b.c', 'default')).toBe('default');
    });
  });

});
