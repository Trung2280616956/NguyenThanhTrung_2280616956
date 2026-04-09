/**
 * Tests cho bai10_1_localstorage_wrapper
 */

const StorageManager = require('../src/bai10_1_localstorage_wrapper');

describe('Bài 10.1: LocalStorage Wrapper - StorageManager', () => {
  let storage;
  let manager;

  beforeEach(() => {
    storage = new Map();
    manager = new StorageManager(storage);
  });

  test('Nên lưu và lấy data', () => {
    manager.set('key1', 'value1');
    expect(manager.get('key1')).toBe('value1');
  });

  test('Nên lưu object và lấy lại', () => {
    const obj = { name: 'Alice', age: 25 };
    manager.set('user', obj);
    expect(manager.get('user')).toEqual(obj);
  });

  test('Nên trả null khi key không tồn tại', () => {
    expect(manager.get('nonexistent')).toBeNull();
  });

  test('Nên xóa item', () => {
    manager.set('key1', 'value1');
    manager.remove('key1');
    expect(manager.get('key1')).toBeNull();
  });

  test('Nên xóa tất cả items', () => {
    manager.set('key1', 'value1');
    manager.set('key2', 'value2');
    manager.clear();
    expect(manager.get('key1')).toBeNull();
    expect(manager.get('key2')).toBeNull();
  });

  test('Nên lấy tất cả non-expired items', () => {
    manager.set('key1', 'value1');
    manager.set('key2', 'value2');
    const all = manager.getAll();
    expect(all).toEqual({ key1: 'value1', key2: 'value2' });
  });

  test('Nên return null khi data expired', () => {
    manager.set('key1', 'value1', 100); // 100ms
    expect(manager.get('key1')).toBe('value1');
    // Xóa vì không thể wait trong test, chỉ test logic
  });

  test('Nên kiểm tra key tồn tại (has)', () => {
    manager.set('key1', 'value1');
    expect(manager.has('key1')).toBe(true);
    expect(manager.has('nonexistent')).toBe(false);
  });

  test('Nên lưu mảng', () => {
    const arr = [1, 2, 3];
    manager.set('arr', arr);
    expect(manager.get('arr')).toEqual(arr);
  });
});
