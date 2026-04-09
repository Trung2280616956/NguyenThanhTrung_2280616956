/**
 * Bài 6.1: Process Manager
 * Module quản lý thông tin process hiện tại
 * @module processManager
 */

/**
 * Lấy thông tin cơ bản về process hiện tại
 * @returns {Object} pid, platform, arch, version, uptime
 */
function getProcessInfo() {
  return {
    pid: process.pid,
    platform: process.platform,
    arch: process.arch,
    version: process.version,
    uptime: process.uptime(),
    execPath: process.execPath
  };
}

/**
 * Lấy thông tin sử dụng bộ nhớ
 * @returns {Object} rss, heapTotal, heapUsed, external
 */
function getMemoryUsage() {
  return process.memoryUsage();
}

/**
 * Lấy thông tin sử dụng CPU của process
 * @returns {Object} user, system (đơn vị microseconds)
 */
function getCPUUsage() {
  return process.cpuUsage();
}

/**
 * Lấy giá trị biến môi trường
 * @param {string} key - Tên biến
 * @returns {string|undefined} Giá trị biến
 */
function getEnvVariable(key) {
  if (typeof key !== 'string') {
    throw new Error('Key must be a string');
  }
  return process.env[key];
}

/**
 * Thiết lập biến môi trường (chỉ tồn tại trong session hiện tại)
 * @param {string} key 
 * @param {string} value 
 */
function setEnvVariable(key, value) {
  if (typeof key !== 'string' || typeof value !== 'string') {
    throw new Error('Key and value must be strings');
  }
  process.env[key] = value;
}

/**
 * Đăng ký hàm xử lý khi process thoát
 * @param {Function} callback 
 */
function onExit(callback) {
  process.on('exit', callback);
}

/**
 * Đăng ký hàm xử lý lỗi không bắt được (Uncaught Exception)
 * @param {Function} callback 
 */
function onUncaughtException(callback) {
  process.on('uncaughtException', callback);
}

module.exports = {
  getProcessInfo,
  getMemoryUsage,
  getCPUUsage,
  getEnvVariable,
  setEnvVariable,
  onExit,
  onUncaughtException
};