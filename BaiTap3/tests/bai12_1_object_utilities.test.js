/**
 * Unit Tests cho Bài 12.1: Object Utilities
 */
const objUtils = require('../src/bai12_1_object_utilities');

describe('Bài 12.1: Object Utilities (Advanced)', () => {
  
  describe('deepClone', () => {
    test('clone object lồng nhau và mảng', () => {
      const original = { 
        a: 1, 
        b: { c: 2, d: [3, 4] },
        e: null 
      };
      const clone = objUtils.deepClone(original);

      expect(clone).toEqual(original);
      expect(clone).not.toBe(original); // Khác tham chiếu
      
      // Thay đổi clone không ảnh hưởng original
      clone.b.c = 99;
      clone.b.d[0] = 99;
      expect(original.b.c).toBe(2);
      expect(original.b.d[0]).toBe(3);
    });

    test('trả về nguyên giá trị nếu không phải object', () => {
      expect(objUtils.deepClone(null)).toBeNull();
      expect(objUtils.deepClone(123)).toBe(123);
      expect(objUtils.deepClone('abc')).toBe('abc');
    });
  });

  describe('deepMerge', () => {
    test('merge đè properties và nested objects', () => {
      const target = { a: 1, b: { x: 1, y: 1 } };
      const source = { b: { y: 2, z: 3 }, c: 4 };
      
      const result = objUtils.deepMerge(target, source);
      
      expect(result).toEqual({ 
        a: 1, 
        b: { x: 1, y: 2, z: 3 }, 
        c: 4 
      });
    });

    test('xử lý mảng khi merge (replace strategy)', () => {
      // Trong implementation của ta, mảng ở source sẽ đè mảng ở target
      const target = { arr: [1, 2] };
      const source = { arr: [3] };
      
      const result = objUtils.deepMerge(target, source);
      expect(result.arr).toEqual([3]);
    });
  });

  describe('get & set', () => {
    const data = { a: { b: { c: 100 } } };

    test('get: lấy value sâu, trả về default nếu thiếu', () => {
      expect(objUtils.get(data, 'a.b.c')).toBe(100);
      expect(objUtils.get(data, 'a.b.x')).toBeUndefined();
      expect(objUtils.get(data, 'a.x.y', 'default')).toBe('default');
      expect(objUtils.get(data, 'x.y.z', 0)).toBe(0);
    });

    test('set: tạo nested object nếu path chưa tồn tại', () => {
      const obj = {};
      objUtils.set(obj, 'x.y.z', 50);
      expect(obj.x.y.z).toBe(50);
    });

    test('set: đè value cũ', () => {
      const obj = { a: 1 };
      objUtils.set(obj, 'a', 2);
      expect(obj.a).toBe(2);
    });
  });

  describe('pick & omit', () => {
    const user = { id: 1, name: 'Dev', age: 30, role: 'admin' };

    test('pick: chỉ lấy các keys được chọn', () => {
      const result = objUtils.pick(user, ['id', 'name']);
      expect(result).toEqual({ id: 1, name: 'Dev' });
      expect(result.age).toBeUndefined();
    });

    test('pick: bỏ qua key không tồn tại', () => {
      const result = objUtils.pick(user, ['id', 'missing']);
      expect(result).toEqual({ id: 1 });
    });

    test('omit: loại bỏ các keys được chọn', () => {
      const result = objUtils.omit(user, ['role', 'age']);
      expect(result).toEqual({ id: 1, name: 'Dev' });
    });
  });

  describe('flatten & unflatten', () => {
    test('flatten object nhiều cấp', () => {
      const obj = { a: 1, b: { c: 2, d: { e: 3 } } };
      expect(objUtils.flatten(obj)).toEqual({
        'a': 1,
        'b.c': 2,
        'b.d.e': 3
      });
    });

    test('unflatten khôi phục lại object', () => {
      const flat = { 'x.y': 10, 'x.z': 20, 'k': 30 };
      const result = objUtils.unflatten(flat);
      expect(result).toEqual({
        x: { y: 10, z: 20 },
        k: 30
      });
    });
  });
});