const EventEmitter = require('events');
const fs = require('fs').promises;
const path = require('path');

/**
 * Bài 4.3: Logger System
 * Hệ thống log đa kênh hỗ trợ levels và events
 * @module LoggerSystem
 */

const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
};

class Logger extends EventEmitter {
  constructor() {
    super();
    this.minLevel = LOG_LEVELS.info; // Default level
    this.logFilePath = null;
  }

  /**
   * Thiết lập level tối thiểu để log
   * @param {string} level - 'debug' | 'info' | 'warn' | 'error'
   */
  setLevel(level) {
    if (LOG_LEVELS[level] === undefined) {
      throw new Error(`Invalid log level: ${level}`);
    }
    this.minLevel = LOG_LEVELS[level];
  }

  /**
   * Cấu hình đường dẫn file log
   * @param {string} filePath 
   */
  setLogFile(filePath) {
    this.logFilePath = filePath;
  }

  /**
   * Ghi log
   * @param {string} level 
   * @param {string} message 
   * @param {Object} [meta] 
   */
  async log(level, message, meta = {}) {
    if (LOG_LEVELS[level] === undefined) return;
    
    // Kiểm tra mức độ ưu tiên
    if (LOG_LEVELS[level] < this.minLevel) return;

    const timestamp = new Date().toISOString();
    const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : '';
    const formattedMessage = `[${timestamp}] [${level.toUpperCase()}] ${message} ${metaStr}`;

    // 1. Console Transport
    this._logToConsole(level, formattedMessage);

    // 2. File Transport
    if (this.logFilePath) {
      await this._appendToFile(formattedMessage + '\n');
    }

    // 3. Emit Event
    this.emit('log', { level, message, meta, timestamp });
    this.emit(level, { message, meta, timestamp });
  }

  _logToConsole(level, message) {
    switch (level) {
      case 'error': console.error(message); break;
      case 'warn': console.warn(message); break;
      default: console.log(message);
    }
  }

  async _appendToFile(content) {
    try {
      await fs.appendFile(this.logFilePath, content, 'utf8');
    } catch (error) {
      // Emit error riêng của logger nếu ghi file thất bại
      this.emit('error', new Error(`Failed to write to log file: ${error.message}`));
    }
  }

  // Convenience methods
  debug(msg, meta) { return this.log('debug', msg, meta); }
  info(msg, meta) { return this.log('info', msg, meta); }
  warn(msg, meta) { return this.log('warn', msg, meta); }
  error(msg, meta) { return this.log('error', msg, meta); }
}

module.exports = Logger;