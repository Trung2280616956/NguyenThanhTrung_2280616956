const EventEmitter = require('events');

/**
 * Bài 4.2: Task Queue Module
 * Quản lý hàng đợi tác vụ với EventEmitter
 * @module TaskQueue
 */
class TaskQueue extends EventEmitter {
  constructor(concurrency = 1) {
    super();
    this.queue = [];
    this.isPaused = false;
    this.isProcessing = false;
  }

  /**
   * Thêm task vào queue
   * @param {Function} task - Hàm trả về Promise hoặc giá trị
   */
  addTask(task) {
    if (typeof task !== 'function') {
      throw new Error('Task must be a function');
    }
    this.queue.push(task);
    this.emit('taskAdded', this.queue.length);
    this._processNext();
  }

  /**
   * Xử lý task tiếp theo trong hàng đợi (Internal)
   * @private
   */
  async _processNext() {
    // Điều kiện dừng: Đang chạy, Đang pause, hoặc Hết queue
    if (this.isProcessing || this.isPaused || this.queue.length === 0) {
      if (this.queue.length === 0 && !this.isProcessing && !this.isPaused) {
        this.emit('queueEmpty');
      }
      return;
    }

    this.isProcessing = true;
    const task = this.queue.shift();

    try {
      const result = await task();
      this.emit('taskCompleted', result);
    } catch (error) {
      this.emit('taskFailed', error);
    } finally {
      this.isProcessing = false;
      // Đệ quy (nhẹ) để xử lý task tiếp theo
      this._processNext();
    }
  }

  /**
   * Tạm dừng xử lý queue
   */
  pause() {
    this.isPaused = true;
    this.emit('paused');
  }

  /**
   * Tiếp tục xử lý queue
   */
  resume() {
    if (this.isPaused) {
      this.isPaused = false;
      this.emit('resumed');
      this._processNext();
    }
  }

  /**
   * Xóa toàn bộ tasks trong queue
   */
  clear() {
    this.queue = [];
    this.emit('cleared');
  }

  /**
   * Lấy số lượng task đang chờ
   */
  get length() {
    return this.queue.length;
  }
}

module.exports = TaskQueue;