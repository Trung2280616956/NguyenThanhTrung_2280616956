/**
 * Bài 12.1: Custom Iterators
 * Implement các custom iterators để làm việc với dữ liệu có cấu trúc
 */

/**
 * Tạo một Range iterable cho phép lặp qua các số từ start đến end
 * @class Range
 * @param {number} start - Giá trị bắt đầu
 * @param {number} end - Giá trị kết thúc (inclusive)
 * @example
 * const range = new Range(1, 3);
 * [...range] // [1, 2, 3]
 */
class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }

  /**
   * Implement Symbol.iterator để Range trở thành iterable
   * @returns {Iterator} Iterator object
   */
  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;

    return {
      next: () => {
        if (current <= end) {
          return { value: current++, done: false };
        }
        return { done: true };
      }
    };
  }
}

/**
 * LinkedList node structure
 * @class Node
 * @param {*} value - Giá trị của node
 */
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

/**
 * Tạo một LinkedList iterable cho phép lặp qua các node
 * @class LinkedList
 * @example
 * const list = new LinkedList();
 * list.append(1).append(2).append(3);
 * [...list] // [1, 2, 3]
 */
class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  /**
   * Thêm giá trị vào cuối danh sách
   * @param {*} value - Giá trị cần thêm
   * @returns {LinkedList} Chính nó (for chaining)
   */
  append(value) {
    const node = new Node(value);

    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }

    this.size++;
    return this;
  }

  /**
   * Implement Symbol.iterator để LinkedList trở thành iterable
   * @returns {Iterator} Iterator object
   */
  [Symbol.iterator]() {
    let current = this.head;

    return {
      next: () => {
        if (current) {
          const value = current.value;
          current = current.next;
          return { value, done: false };
        }
        return { done: true };
      }
    };
  }
}

/**
 * Tạo một custom iterator cho array với thêm các phương thức điều khiển
 * @param {Array} array - Mảng cần iterate
 * @returns {Object} Iterator object với methods next(), reset(), index()
 * @example
 * const iter = createIterator([1, 2, 3]);
 * iter.next() // { value: 1, done: false }
 * iter.reset()
 * iter.index() // 0
 */
function createIterator(array) {
  let index = 0;

  return {
    /**
     * Lấy giá trị tiếp theo
     * @returns {Object} Iterator result
     */
    next() {
      if (index < array.length) {
        return { value: array[index++], done: false };
      }
      return { done: true };
    },

    /**
     * Reset iterator về đầu
     * @returns {void}
     */
    reset() {
      index = 0;
    },

    /**
     * Lấy vị trí hiện tại
     * @returns {number} Vị trí index
     */
    index() {
      return index;
    },

    /**
     * Kiểm tra còn phần tử hay không
     * @returns {boolean} true nếu còn phần tử
     */
    hasNext() {
      return index < array.length;
    }
  };
}

/**
 * Tạo một infinite iterator tạo ra chuỗi số vô hạn từ start
 * Dùng cẩn thận vì nó không có điểm dừng
 * @param {number} start - Giá trị bắt đầu
 * @returns {Object} Iterator object
 * @example
 * const inf = infiniteSequence(0);
 * inf.next() // { value: 0, done: false }
 * inf.next() // { value: 1, done: false }
 */
function infiniteSequence(start = 0) {
  let current = start;

  return {
    /**
     * Lấy giá trị tiếp theo (không bao giờ hoàn thành)
     * @returns {Object} Iterator result với done: false
     */
    next() {
      return {
        value: current++,
        done: false
      };
    },

    /**
     * Reset sequence về giá trị bắt đầu
     * @returns {void}
     */
    reset() {
      current = start;
    },

    /**
     * Lấy giá trị hiện tại
     * @returns {number} Giá trị hiện tại
     */
    current() {
      return current - 1;
    }
  };
}

module.exports = {
  Range,
  LinkedList,
  Node,
  createIterator,
  infiniteSequence
};
