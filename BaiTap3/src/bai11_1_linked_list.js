/**
 * Bài 11.1: Singly Linked List
 * @module LinkedList
 */

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  /**
   * Thêm phần tử vào cuối danh sách (O(1))
   * @param {*} value 
   */
  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }

  /**
   * Thêm phần tử vào đầu danh sách (O(1))
   * @param {*} value 
   */
  prepend(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
    return this;
  }

  /**
   * Chèn phần tử tại index (O(n))
   * @param {number} index 
   * @param {*} value 
   */
  insert(index, value) {
    if (index < 0 || index > this.length) return false;
    if (index === 0) return !!this.prepend(value);
    if (index === this.length) return !!this.append(value);

    const newNode = new Node(value);
    let prev = this._getNodeAtIndex(index - 1);
    
    newNode.next = prev.next;
    prev.next = newNode;
    this.length++;
    return true;
  }

  /**
   * Xóa node đầu tiên có giá trị value (O(n))
   * @param {*} value 
   */
  remove(value) {
    if (!this.head) return null;

    // Xóa Head
    if (this.head.value === value) {
      this.head = this.head.next;
      this.length--;
      if (this.length === 0) this.tail = null;
      return true;
    }

    let current = this.head;
    while (current.next) {
      if (current.next.value === value) {
        current.next = current.next.next;
        // Nếu xóa tail, cập nhật tail về current
        if (!current.next) {
          this.tail = current;
        }
        this.length--;
        return true;
      }
      current = current.next;
    }
    return false;
  }

  /**
   * Tìm node chứa value (O(n))
   * @param {*} value 
   */
  find(value) {
    let current = this.head;
    while (current) {
      if (current.value === value) return current;
      current = current.next;
    }
    return null;
  }

  /**
   * Chuyển danh sách thành mảng
   */
  toArray() {
    const nodes = [];
    let current = this.head;
    while (current) {
      nodes.push(current.value);
      current = current.next;
    }
    return nodes;
  }

  /**
   * Đảo ngược danh sách (O(n))
   */
  reverse() {
    let current = this.head;
    this.tail = this.head;
    let prev = null;
    let next = null;

    while (current) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
    return this;
  }

  get size() {
    return this.length;
  }

  // Helper private
  _getNodeAtIndex(index) {
    let current = this.head;
    let count = 0;
    while (current) {
      if (count === index) return current;
      count++;
      current = current.next;
    }
    return null;
  }
}

module.exports = LinkedList;