/**
 * Unit Tests cho Bài 7.2: Spread Operator
 */

const {
  cloneDeep,
  mergeArraysUnique,
  updateNestedObject,
  immutablePush,
  immutablePop,
  immutableShift,
  immutableUnshift,
  immutableInsert,
  immutableRemove,
  immutableUpdate,
  combineObjects,
  immutableFilter
} = require('../src/bai7_2_spread_operator');

describe('Bài 7.2: Spread Operator', () => {

  describe('cloneDeep', () => {
    test('Deep clone object', () => {
      const original = { a: 1, b: { c: 2 } };
      const cloned = cloneDeep(original);
      cloned.b.c = 99;
      expect(original.b.c).toBe(2);
      expect(cloned.b.c).toBe(99);
    });

    test('Deep clone array', () => {
      const original = [1, [2, 3], { a: 4 }];
      const cloned = cloneDeep(original);
      cloned[1][0] = 99;
      expect(original[1][0]).toBe(2);
    });

    test('Clone primitive types', () => {
      expect(cloneDeep(42)).toBe(42);
      expect(cloneDeep('hello')).toBe('hello');
      expect(cloneDeep(true)).toBe(true);
    });

    test('Clone Date object', () => {
      const date = new Date('2024-01-01');
      const cloned = cloneDeep(date);
      expect(cloned).not.toBe(date);
      expect(cloned.getTime()).toBe(date.getTime());
    });
  });

  describe('mergeArraysUnique', () => {
    test('Merge arrays loại bỏ duplicates', () => {
      const result = mergeArraysUnique([1, 2, 3], [3, 4, 5]);
      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    test('Merge nhiều arrays', () => {
      const result = mergeArraysUnique([1], [2], [3, 1]);
      expect(result.sort()).toEqual([1, 2, 3]);
    });

    test('Array rỗng', () => {
      const result = mergeArraysUnique([], [1, 2]);
      expect(result).toEqual([1, 2]);
    });
  });

  describe('updateNestedObject', () => {
    test('Update nested property', () => {
      const obj = { user: { profile: { name: 'John' } } };
      const result = updateNestedObject(obj, 'user.profile.name', 'Jane');
      expect(result.user.profile.name).toBe('Jane');
      expect(obj.user.profile.name).toBe('John');
    });

    test('Tạo missing nested path', () => {
      const obj = { user: {} };
      const result = updateNestedObject(obj, 'user.profile.age', 30);
      expect(result.user.profile.age).toBe(30);
    });

    test('Throw error khi input không phải object', () => {
      expect(() => updateNestedObject(null, 'a.b', 1)).toThrow('obj phải là object');
    });
  });

  describe('immutablePush', () => {
    test('Thêm item vào array', () => {
      const arr = [1, 2, 3];
      const result = immutablePush(arr, 4);
      expect(result).toEqual([1, 2, 3, 4]);
      expect(arr).toEqual([1, 2, 3]);
    });

    test('Thêm nhiều items', () => {
      const result = immutablePush([1], 2, 3, 4);
      expect(result).toEqual([1, 2, 3, 4]);
    });
  });

  describe('immutablePop', () => {
    test('Xóa phần tử cuối', () => {
      const arr = [1, 2, 3];
      const result = immutablePop(arr);
      expect(result).toEqual([1, 2]);
      expect(arr).toEqual([1, 2, 3]);
    });
  });

  describe('immutableShift', () => {
    test('Xóa phần tử đầu', () => {
      const arr = [1, 2, 3];
      const result = immutableShift(arr);
      expect(result).toEqual([2, 3]);
      expect(arr).toEqual([1, 2, 3]);
    });
  });

  describe('immutableUnshift', () => {
    test('Thêm item vào đầu', () => {
      const arr = [2, 3];
      const result = immutableUnshift(arr, 1);
      expect(result).toEqual([1, 2, 3]);
      expect(arr).toEqual([2, 3]);
    });

    test('Thêm nhiều items vào đầu', () => {
      const result = immutableUnshift([3], 1, 2);
      expect(result).toEqual([1, 2, 3]);
    });
  });

  describe('immutableInsert', () => {
    test('Insert item tại index', () => {
      const arr = [1, 2, 4];
      const result = immutableInsert(arr, 2, 3);
      expect(result).toEqual([1, 2, 3, 4]);
      expect(arr).toEqual([1, 2, 4]);
    });

    test('Insert tại đầu', () => {
      const result = immutableInsert([2, 3], 0, 1);
      expect(result).toEqual([1, 2, 3]);
    });
  });

  describe('immutableRemove', () => {
    test('Remove item tại index', () => {
      const arr = [1, 2, 3, 4];
      const result = immutableRemove(arr, 1);
      expect(result).toEqual([1, 3, 4]);
      expect(arr).toEqual([1, 2, 3, 4]);
    });
  });

  describe('immutableUpdate', () => {
    test('Update item tại index', () => {
      const arr = [1, 2, 3];
      const result = immutableUpdate(arr, 1, 99);
      expect(result).toEqual([1, 99, 3]);
      expect(arr).toEqual([1, 2, 3]);
    });
  });

  describe('combineObjects', () => {
    test('Combine objects', () => {
      const result = combineObjects({ a: 1 }, { b: 2 }, { c: 3 });
      expect(result).toEqual({ a: 1, b: 2, c: 3 });
    });

    test('Later values override earlier', () => {
      const result = combineObjects({ a: 1 }, { a: 99 });
      expect(result.a).toBe(99);
    });

    test('Bỏ qua non-object values', () => {
      const result = combineObjects({ a: 1 }, null, { b: 2 });
      expect(result).toEqual({ a: 1, b: 2 });
    });
  });

  describe('immutableFilter', () => {
    test('Filter array', () => {
      const arr = [1, 2, 3, 4, 5];
      const result = immutableFilter(arr, x => x > 2);
      expect(result).toEqual([3, 4, 5]);
      expect(arr).toEqual([1, 2, 3, 4, 5]);
    });

    test('Filter objects', () => {
      const arr = [{ id: 1, active: true }, { id: 2, active: false }];
      const result = immutableFilter(arr, x => x.active);
      expect(result.length).toBe(1);
      expect(result[0].id).toBe(1);
    });
  });

});
