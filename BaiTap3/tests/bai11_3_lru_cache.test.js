/**
 * Unit Tests cho Bài 11.3: LRU Cache
 */
const LRUCache = require('../src/bai11_3_lru_cache');

describe('Bài 11.3: LRU Cache', () => {
  let lru;

  beforeEach(() => {
    lru = new LRUCache(3); // Capacity = 3
  });

  test('put và get hoạt động cơ bản', () => {
    lru.put('a', 1);
    lru.put('b', 2);
    expect(lru.get('a')).toBe(1);
    expect(lru.get('c')).toBeUndefined();
  });

  test('cập nhật thứ tự ưu tiên khi get', () => {
    lru.put('a', 1); // [a]
    lru.put('b', 2); // [a, b]
    lru.put('c', 3); // [a, b, c] 
    lru.get('a');    
    lru.put('d', 4); 
    
    expect(lru.get('b')).toBeUndefined(); // b bị xóa
    expect(lru.keys()).toEqual(['c', 'a', 'd']);
    expect(lru.get('a')).toBe(1);         
  });

  test('cập nhật giá trị key đã tồn tại', () => {
    lru.put('a', 1);
    lru.put('b', 2); // [a, b]
    
    lru.put('a', 99); // Update a -> [b, a]
    
    expect(lru.get('a')).toBe(99);
    expect(lru.keys()).toEqual(['b', 'a']);
  });

  test('xóa phần tử', () => {
    lru.put('a', 1);
    lru.delete('a');
    expect(lru.size).toBe(0);
  });

  test('clear toàn bộ cache', () => {
    lru.put('a', 1);
    lru.put('b', 2);
    lru.clear();
    expect(lru.size).toBe(0);
  });
});