/**
 * Bài 11.2: Queue & Stack
 * @module DataStructures
 */

class Queue {
  constructor() {
    this.items = {}; // Object storage for O(1) dequeue
    this.head = 0;
    this.tail = 0;
  }

  enqueue(item) {
    this.items[this.tail] = item;
    this.tail++;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    
    const item = this.items[this.head];
    delete this.items[this.head];
    this.head++;
    
    // Reset indices if empty to prevent integer overflow (theory)
    if (this.isEmpty()) {
      this.head = 0;
      this.tail = 0;
    }
    
    return item;
  }

  peek() {
    if (this.isEmpty()) return undefined;
    return this.items[this.head];
  }

  isEmpty() {
    return this.tail === this.head;
  }

  get size() {
    return this.tail - this.head;
  }
}

class Stack {
  constructor() {
    this.items = []; // Array is perfect for Stack (push/pop are O(1))
  }

  push(item) {
    this.items.push(item);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    if (this.isEmpty()) return undefined;
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  get size() {
    return this.items.length;
  }
}

module.exports = { Queue, Stack };