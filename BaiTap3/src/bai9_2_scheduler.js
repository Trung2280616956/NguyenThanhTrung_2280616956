const EventEmitter = require('events');

/**
 * Bài 9.2: Scheduler
 * Quản lý tác vụ định kỳ (Cron, Interval, Timeout)
 * @module Scheduler
 */
class Scheduler extends EventEmitter {
  constructor() {
    super();
    this.tasks = new Map(); // Store tasks: id -> taskObj
    this.cronInterval = null;
    this._startCronTicker();
  }

  // --- Helper: Cron Parser (Cơ bản) ---
  _isCronMatch(expression, date) {
    // Format: minute hour day month dayOfWeek
    // Hỗ trợ: * (all) hoặc số cụ thể. Chưa hỗ trợ range (1-5) hay step (*/5)
    const parts = expression.split(' ');
    if (parts.length !== 5) return false;

    const [min, hour, day, month, dayOfWeek] = parts;
    
    const check = (val, current) => val === '*' || parseInt(val) === current;

    return check(min, date.getMinutes()) &&
           check(hour, date.getHours()) &&
           check(day, date.getDate()) &&
           check(month, date.getMonth() + 1) && // Month 0-11
           check(dayOfWeek, date.getDay());
  }

  // Chạy một timer kiểm tra mỗi phút cho các task Cron
  _startCronTicker() {
    // Canh chỉnh để chạy đúng giây thứ 0 của phút tiếp theo
    const now = new Date();
    const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    setTimeout(() => {
      this._runCronChecks();
      // Sau đó set interval mỗi 60s
      this.cronInterval = setInterval(() => this._runCronChecks(), 60000);
    }, msToNextMinute);
  }

  _runCronChecks() {
    const now = new Date();
    this.tasks.forEach((task, id) => {
      if (task.type === 'cron' && !task.paused) {
        if (this._isCronMatch(task.expression, now)) {
          this._executeTask(id, task);
        }
      }
    });
  }

  _executeTask(id, task) {
    try {
      task.fn();
      this.emit('taskExecuted', id);
    } catch (error) {
      this.emit('taskFailed', id, error);
    }
  }

  _generateId() {
    return 'task_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Schedule task chạy 1 lần tại thời điểm time
   * @param {Function} taskFn 
   * @param {Date|number} time - Date object hoặc timestamp
   */
  schedule(taskFn, time) {
    const id = this._generateId();
    const delay = (time instanceof Date ? time.getTime() : time) - Date.now();

    if (delay <= 0) {
      throw new Error('Time must be in the future');
    }

    const timerId = setTimeout(() => {
      if (!this.tasks.get(id).paused) {
        this._executeTask(id, { fn: taskFn });
      }
      this.tasks.delete(id); // One-time task cleanup
    }, delay);

    this.tasks.set(id, {
      type: 'timeout',
      fn: taskFn,
      timerId,
      paused: false
    });

    return id;
  }

  /**
   * Schedule task chạy lặp lại
   * @param {Function} taskFn 
   * @param {number} intervalMs 
   */
  scheduleInterval(taskFn, intervalMs) {
    const id = this._generateId();
    
    const timerId = setInterval(() => {
      const task = this.tasks.get(id);
      if (task && !task.paused) {
        this._executeTask(id, task);
      }
    }, intervalMs);

    this.tasks.set(id, {
      type: 'interval',
      fn: taskFn,
      timerId,
      paused: false
    });

    return id;
  }

  /**
   * Schedule task theo Cron expression (Basic)
   * @param {Function} taskFn 
   * @param {string} cronExpression - "* * * * *"
   */
  scheduleCron(taskFn, cronExpression) {
    const id = this._generateId();
    // Cron được xử lý bởi _runCronChecks global
    this.tasks.set(id, {
      type: 'cron',
      fn: taskFn,
      expression: cronExpression,
      paused: false
    });
    return id;
  }

  cancel(taskId) {
    const task = this.tasks.get(taskId);
    if (!task) return false;

    if (task.type === 'timeout') clearTimeout(task.timerId);
    if (task.type === 'interval') clearInterval(task.timerId);
    // Cron không cần clear timer riêng

    this.tasks.delete(taskId);
    return true;
  }

  pause(taskId) {
    const task = this.tasks.get(taskId);
    if (task) task.paused = true;
  }

  resume(taskId) {
    const task = this.tasks.get(taskId);
    if (task) task.paused = false;
  }

  getScheduledTasks() {
    return Array.from(this.tasks.entries()).map(([id, task]) => ({
      id,
      type: task.type,
      paused: task.paused
    }));
  }

  // Dọn dẹp khi app tắt
  stop() {
    if (this.cronInterval) clearInterval(this.cronInterval);
    this.tasks.forEach(t => {
      if (t.timerId) clearTimeout(t.timerId);
      if (t.timerId && t.type === 'interval') clearInterval(t.timerId);
    });
    this.tasks.clear();
  }
}

module.exports = Scheduler;