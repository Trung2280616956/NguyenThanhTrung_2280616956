/**
 * Unit Tests cho Bài 12.2: Array Utilities
 */
const arrUtils = require('../src/bai12_2_array_utilities');

describe('Bài 12.2: Array Utilities (Advanced)', () => {
  
  describe('chunk', () => {
    test('chia mảng rỗng hoặc size <= 0', () => {
      expect(arrUtils.chunk([], 2)).toEqual([]);
      expect(arrUtils.chunk([1, 2], 0)).toEqual([]);
    });

    test('chunk với phần dư', () => {
      expect(arrUtils.chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });
  });

  describe('flatten', () => {
    test('làm phẳng mảng theo depth', () => {
      const nested = [1, [2, [3, [4]]]];
      expect(arrUtils.flatten(nested, 1)).toEqual([1, 2, [3, [4]]]);
      expect(arrUtils.flatten(nested, 2)).toEqual([1, 2, 3, [4]]);
      expect(arrUtils.flatten(nested, Infinity)).toEqual([1, 2, 3, 4]);
    });
  });

  describe('unique', () => {
    test('loại bỏ phần tử trùng lặp', () => {
      expect(arrUtils.unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
    });
  });

  describe('intersection & difference', () => {
    test('intersection: giao của 3 mảng', () => {
      const a = [1, 2, 3, 4];
      const b = [2, 3, 5];
      const c = [2, 3, 6];
      expect(arrUtils.intersection(a, b, c)).toEqual([2, 3]);
    });

    test('intersection: không có phần chung', () => {
      expect(arrUtils.intersection([1], [2])).toEqual([]);
    });

    test('difference: có trong a không có trong b', () => {
      expect(arrUtils.difference([1, 2, 3], [2, 4])).toEqual([1, 3]);
    });
  });

  describe('shuffle', () => {
    test('xáo trộn giữ nguyên số lượng phần tử', () => {
      const arr = [1, 2, 3, 4, 5];
      const shuffled = arrUtils.shuffle(arr);
      
      expect(shuffled).toHaveLength(arr.length);
      expect(shuffled).toEqual(expect.arrayContaining(arr)); // Chứa đủ các phần tử cũ
      expect(shuffled).not.toBe(arr); // Không phải tham chiếu cũ
    });
  });

  describe('groupBy', () => {
    test('nhóm theo key string', () => {
      const users = [
        { role: 'admin', name: 'A' },
        { role: 'user', name: 'B' },
        { role: 'admin', name: 'C' }
      ];
      const result = arrUtils.groupBy(users, 'role');
      expect(result.admin).toHaveLength(2);
      expect(result.user).toHaveLength(1);
    });

    test('nhóm theo function', () => {
      const nums = [1, 2, 3, 4, 5];
      // Nhóm chẵn lẻ
      const result = arrUtils.groupBy(nums, n => n % 2 === 0 ? 'even' : 'odd');
      expect(result.even).toEqual([2, 4]);
      expect(result.odd).toEqual([1, 3, 5]);
    });
  });

  describe('sortBy', () => {
    test('sắp xếp tăng dần và giảm dần', () => {
      const arr = [{ x: 3 }, { x: 1 }, { x: 2 }];
      
      const asc = arrUtils.sortBy(arr, 'x', 'asc');
      expect(asc.map(i => i.x)).toEqual([1, 2, 3]);

      const desc = arrUtils.sortBy(arr, 'x', 'desc');
      expect(desc.map(i => i.x)).toEqual([3, 2, 1]);
    });
  });
});