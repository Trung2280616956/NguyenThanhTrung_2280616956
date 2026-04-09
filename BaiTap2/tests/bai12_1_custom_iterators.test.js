/**
 * Tests cho Bài 12.1: Custom Iterators
 */

const {
  Range,
  LinkedList,
  createIterator,
  infiniteSequence
} = require('../src/bai12_1_custom_iterators');

describe('Bài 12.1: Custom Iterators', () => {
  describe('Range Iterator', () => {
    it('Nên iterate qua range từ start đến end', () => {
      const range = new Range(1, 5);
      const result = [...range];
      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Nên handle single element range', () => {
      const range = new Range(5, 5);
      const result = [...range];
      expect(result).toEqual([5]);
    });

    it('Nên handle negative numbers', () => {
      const range = new Range(-2, 2);
      const result = [...range];
      expect(result).toEqual([-2, -1, 0, 1, 2]);
    });

    it('Nên return empty array khi start > end', () => {
      const range = new Range(5, 1);
      const result = [...range];
      expect(result).toEqual([]);
    });
  });

  describe('LinkedList Iterator', () => {
    it('Nên iterate qua linked list nodes', () => {
      const list = new LinkedList();
      list.append(10).append(20).append(30);
      const result = [...list];
      expect(result).toEqual([10, 20, 30]);
    });

    it('Nên handle empty linked list', () => {
      const list = new LinkedList();
      const result = [...list];
      expect(result).toEqual([]);
    });

    it('Nên track size khi append', () => {
      const list = new LinkedList();
      list.append(1).append(2).append(3);
      expect(list.size).toBe(3);
    });

    it('Nên iterate multiple times', () => {
      const list = new LinkedList();
      list.append('a').append('b').append('c');
      const result1 = [...list];
      const result2 = [...list];
      expect(result1).toEqual(result2);
      expect(result1).toEqual(['a', 'b', 'c']);
    });
  });

  describe('createIterator Function', () => {
    it('Nên create iterator với next() method', () => {
      const iter = createIterator([1, 2, 3]);
      expect(iter.next()).toEqual({ value: 1, done: false });
      expect(iter.next()).toEqual({ value: 2, done: false });
      expect(iter.next()).toEqual({ value: 3, done: false });
      expect(iter.next()).toEqual({ done: true });
    });

    it('Nên reset iterator về đầu', () => {
      const iter = createIterator([1, 2, 3]);
      iter.next();
      iter.next();
      iter.reset();
      expect(iter.next()).toEqual({ value: 1, done: false });
    });

    it('Nên return correct index()', () => {
      const iter = createIterator(['a', 'b', 'c']);
      expect(iter.index()).toBe(0);
      iter.next();
      expect(iter.index()).toBe(1);
      iter.next();
      expect(iter.index()).toBe(2);
    });

    it('Nên kiểm tra hasNext() đúng', () => {
      const iter = createIterator([1, 2]);
      expect(iter.hasNext()).toBe(true);
      iter.next();
      expect(iter.hasNext()).toBe(true);
      iter.next();
      expect(iter.hasNext()).toBe(false);
    });

    it('Nên work với empty array', () => {
      const iter = createIterator([]);
      expect(iter.next()).toEqual({ done: true });
      expect(iter.hasNext()).toBe(false);
    });
  });

  describe('infiniteSequence Function', () => {
    it('Nên tạo infinite sequence từ start value', () => {
      const inf = infiniteSequence(0);
      expect(inf.next().value).toBe(0);
      expect(inf.next().value).toBe(1);
      expect(inf.next().value).toBe(2);
      expect(inf.next().done).toBe(false); // Never done
    });

    it('Nên support negative start values', () => {
      const inf = infiniteSequence(-1);
      expect(inf.next().value).toBe(-1);
      expect(inf.next().value).toBe(0);
      expect(inf.next().value).toBe(1);
    });

    it('Nên reset sequence', () => {
      const inf = infiniteSequence(5);
      inf.next();
      inf.next();
      inf.reset();
      expect(inf.next().value).toBe(5);
    });

    it('Nên current() return current value', () => {
      const inf = infiniteSequence(10);
      inf.next(); // Move to 11
      expect(inf.current()).toBe(10);
      inf.next();
      expect(inf.current()).toBe(11);
    });

    it('Nên default start từ 0', () => {
      const inf = infiniteSequence();
      expect(inf.next().value).toBe(0);
      expect(inf.next().value).toBe(1);
    });
  });
});
