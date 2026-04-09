/**
 * Tests cho Bài 12.2: Generators
 */

const {
  range,
  fibonacci,
  asyncGenerator,
  paginate,
  objectEntries,
  repeat,
  filterGen,
  mapGen
} = require('../src/bai12_2_generators');

describe('Bài 12.2: Generators', () => {
  describe('range Generator', () => {
    it('Nên generate range với default step=1', () => {
      const result = [...range(1, 5)];
      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Nên generate range với custom step', () => {
      const result = [...range(0, 10, 2)];
      expect(result).toEqual([0, 2, 4, 6, 8, 10]);
    });

    it('Nên generate single value range', () => {
      const result = [...range(3, 3)];
      expect(result).toEqual([3]);
    });

    it('Nên return empty range khi start > end', () => {
      const result = [...range(10, 1)];
      expect(result).toEqual([]);
    });

    it('Nên throw error với step <= 0', () => {
      expect(() => [...range(1, 5, 0)]).toThrow('Step phải lớn hơn 0');
      expect(() => [...range(1, 5, -1)]).toThrow('Step phải lớn hơn 0');
    });

    it('Nên handle negative numbers', () => {
      const result = [...range(-3, 3)];
      expect(result).toEqual([-3, -2, -1, 0, 1, 2, 3]);
    });
  });

  describe('fibonacci Generator', () => {
    it('Nên generate fibonacci sequence', () => {
      const result = [...fibonacci(5)];
      expect(result).toEqual([0, 1, 1, 2, 3]);
    });

    it('Nên generate first fibonacci number', () => {
      const result = [...fibonacci(1)];
      expect(result).toEqual([0]);
    });

    it('Nên generate two fibonacci numbers', () => {
      const result = [...fibonacci(2)];
      expect(result).toEqual([0, 1]);
    });

    it('Nên return empty khi n <= 0', () => {
      const result = [...fibonacci(0)];
      expect(result).toEqual([]);
    });

    it('Nên generate large fibonacci sequence', () => {
      const result = [...fibonacci(8)];
      expect(result).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });

    it('Nên generate negative n', () => {
      const result = [...fibonacci(-5)];
      expect(result).toEqual([]);
    });
  });

  describe('asyncGenerator', () => {
    it('Nên handle async generator', async () => {
      const result = [];
      for await (const value of asyncGenerator(3, 10)) {
        result.push(value);
      }
      expect(result).toEqual([1, 2, 3]);
    });

    it('Nên use default count=3', async () => {
      const result = [];
      for await (const value of asyncGenerator(undefined, 10)) {
        result.push(value);
      }
      expect(result).toEqual([1, 2, 3]);
    });

    it('Nên use default delay=100', async () => {
      const start = Date.now();
      const result = [];
      for await (const value of asyncGenerator(2)) {
        result.push(value);
      }
      const elapsed = Date.now() - start;
      expect(result).toEqual([1, 2]);
      expect(elapsed).toBeGreaterThanOrEqual(190);
    });
  });

  describe('paginate Generator', () => {
    it('Nên paginate array into pages', () => {
      const result = [...paginate([1, 2, 3, 4, 5], 2)];
      expect(result).toEqual([[1, 2], [3, 4], [5]]);
    });

    it('Nên handle exact division', () => {
      const result = [...paginate([1, 2, 3, 4], 2)];
      expect(result).toEqual([[1, 2], [3, 4]]);
    });

    it('Nên handle pageSize = array length', () => {
      const result = [...paginate([1, 2, 3], 3)];
      expect(result).toEqual([[1, 2, 3]]);
    });

    it('Nên handle pageSize > array length', () => {
      const result = [...paginate([1, 2], 5)];
      expect(result).toEqual([[1, 2]]);
    });

    it('Nên return empty array khi items empty', () => {
      const result = [...paginate([], 2)];
      expect(result).toEqual([]);
    });

    it('Nên throw error với pageSize <= 0', () => {
      expect(() => [...paginate([1, 2], 0)]).toThrow('pageSize phải lớn hơn 0');
      expect(() => [...paginate([1, 2], -1)]).toThrow('pageSize phải lớn hơn 0');
    });
  });

  describe('objectEntries Generator', () => {
    it('Nên generate object entries', () => {
      const obj = { a: 1, b: 2, c: 3 };
      const result = [...objectEntries(obj)];
      expect(result).toEqual([['a', 1], ['b', 2], ['c', 3]]);
    });

    it('Nên handle empty object', () => {
      const result = [...objectEntries({})];
      expect(result).toEqual([]);
    });

    it('Nên handle nested objects', () => {
      const obj = { x: { nested: true }, y: 2 };
      const result = [...objectEntries(obj)];
      expect(result[0]).toEqual(['x', { nested: true }]);
      expect(result[1]).toEqual(['y', 2]);
    });
  });

  describe('repeat Generator', () => {
    it('Nên repeat value N times', () => {
      const result = [...repeat('hi', 3)];
      expect(result).toEqual(['hi', 'hi', 'hi']);
    });

    it('Nên repeat different types', () => {
      const result = [...repeat(5, 4)];
      expect(result).toEqual([5, 5, 5, 5]);
    });

    it('Nên repeat 0 times', () => {
      const result = [...repeat('x', 0)];
      expect(result).toEqual([]);
    });

    it('Nên handle default infinite repeat (limited in test)', () => {
      const iter = repeat('*', 1);
      const result = [];
      for (const value of iter) {
        result.push(value);
      }
      expect(result).toEqual(['*']);
    });
  });

  describe('filterGen Generator', () => {
    it('Nên filter values từ generator', () => {
      function* gen() {
        yield 1;
        yield 2;
        yield 3;
        yield 4;
      }
      const result = [...filterGen(gen(), x => x > 2)];
      expect(result).toEqual([3, 4]);
    });

    it('Nên filter strings', () => {
      function* gen() {
        yield 'a';
        yield 'b';
        yield 'c';
      }
      const result = [...filterGen(gen(), x => x !== 'b')];
      expect(result).toEqual(['a', 'c']);
    });

    it('Nên return empty khi no match', () => {
      function* gen() {
        yield 1;
        yield 2;
        yield 3;
      }
      const result = [...filterGen(gen(), x => x > 10)];
      expect(result).toEqual([]);
    });
  });

  describe('mapGen Generator', () => {
    it('Nên map values từ generator', () => {
      function* gen() {
        yield 1;
        yield 2;
        yield 3;
      }
      const result = [...mapGen(gen(), x => x * 2)];
      expect(result).toEqual([2, 4, 6]);
    });

    it('Nên map strings', () => {
      function* gen() {
        yield 'a';
        yield 'b';
        yield 'c';
      }
      const result = [...mapGen(gen(), x => x.toUpperCase())];
      expect(result).toEqual(['A', 'B', 'C']);
    });

    it('Nên compose map and filter', () => {
      function* gen() {
        yield 1;
        yield 2;
        yield 3;
        yield 4;
      }
      const mapped = mapGen(gen(), x => x * 2);
      const result = [...filterGen(mapped, x => x > 4)];
      expect(result).toEqual([6, 8]);
    });
  });
});
