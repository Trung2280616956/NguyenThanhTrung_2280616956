/**
 * Unit Tests cho Bài 11.1: LinkedList
 */
const LinkedList = require('../src/bai11_1_linked_list');

describe('Bài 11.1: LinkedList', () => {
  let list;

  beforeEach(() => {
    list = new LinkedList();
  });

  test('append() thêm vào cuối', () => {
    list.append(1).append(2);
    expect(list.toArray()).toEqual([1, 2]);
    expect(list.size).toBe(2);
    expect(list.tail.value).toBe(2);
  });

  test('prepend() thêm vào đầu', () => {
    list.append(1);
    list.prepend(0);
    expect(list.toArray()).toEqual([0, 1]);
    expect(list.head.value).toBe(0);
  });

  test('insert() chèn đúng vị trí', () => {
    list.append(1).append(3);
    list.insert(1, 2); // [1, 2, 3]
    expect(list.toArray()).toEqual([1, 2, 3]);
    
    list.insert(0, 0); // [0, 1, 2, 3]
    expect(list.head.value).toBe(0);
  });

  test('remove() xóa phần tử', () => {
    list.append(1).append(2).append(3);
    
    list.remove(2); // Xóa giữa: [1, 3]
    expect(list.toArray()).toEqual([1, 3]);
    
    list.remove(1); // Xóa đầu: [3]
    expect(list.head.value).toBe(3);
    
    list.remove(3); // Xóa cuối: []
    expect(list.head).toBeNull();
    expect(list.tail).toBeNull();
  });

  test('find() tìm kiếm', () => {
    list.append('a').append('b');
    expect(list.find('b').value).toBe('b');
    expect(list.find('c')).toBeNull();
  });

  test('reverse() đảo ngược danh sách', () => {
    list.append(1).append(2).append(3);
    list.reverse();
    
    expect(list.toArray()).toEqual([3, 2, 1]);
    expect(list.head.value).toBe(3);
    expect(list.tail.value).toBe(1);
  });
});