/**
 * Unit Tests cho Bài 11.2: Queue & Stack
 */
const { Queue, Stack } = require('../src/bai11_2_queue_stack');

describe('Bài 11.2: Queue & Stack', () => {
  
  describe('Queue (FIFO)', () => {
    let queue;
    beforeEach(() => { queue = new Queue(); });

    test('enqueue và dequeue đúng thứ tự', () => {
      queue.enqueue('a');
      queue.enqueue('b');
      
      expect(queue.size).toBe(2);
      expect(queue.dequeue()).toBe('a');
      expect(queue.dequeue()).toBe('b');
      expect(queue.isEmpty()).toBe(true);
    });

    test('peek xem phần tử đầu', () => {
      queue.enqueue(1);
      expect(queue.peek()).toBe(1);
      expect(queue.size).toBe(1); // Peek không xóa
    });
  });

  describe('Stack (LIFO)', () => {
    let stack;
    beforeEach(() => { stack = new Stack(); });

    test('push và pop đúng thứ tự', () => {
      stack.push(1);
      stack.push(2);
      
      expect(stack.size).toBe(2);
      expect(stack.pop()).toBe(2); // Lấy thằng vào sau cùng
      expect(stack.pop()).toBe(1);
    });

    test('peek xem phần tử đỉnh', () => {
      stack.push('top');
      expect(stack.peek()).toBe('top');
    });
  });
});