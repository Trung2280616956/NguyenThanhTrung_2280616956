const path = require('path');

/**
 * Bài 5.1: Path Utilities
 * Module tiện ích xử lý đường dẫn file/thư mục
 * @module pathUtilities
 */

/**
 * Kiểm tra input có phải string không
 * @private
 */
function _validateString(p, name = 'path') {
  if (typeof p !== 'string') {
    throw new Error(`${name} must be a string`);
  }
}

/**
 * Chuẩn hóa đường dẫn (giải quyết '..', '.')
 * @param {string} p - Đường dẫn input
 * @returns {string} Đường dẫn đã chuẩn hóa
 */
function normalizePath(p) {
  _validateString(p);
  return path.normalize(p);
}

/**
 * Nối các đoạn đường dẫn lại với nhau
 * @param {...string} paths - Các đoạn đường dẫn
 * @returns {string} Đường dẫn hoàn chỉnh
 */
function joinPaths(...paths) {
  if (paths.some(p => typeof p !== 'string')) {
    throw new Error('All paths must be strings');
  }
  return path.join(...paths);
}

/**
 * Giải quyết đường dẫn tuyệt đối từ các đoạn
 * @param {...string} paths 
 * @returns {string} Đường dẫn tuyệt đối
 */
function resolvePath(...paths) {
  if (paths.some(p => typeof p !== 'string')) {
    throw new Error('All paths must be strings');
  }
  return path.resolve(...paths);
}

/**
 * Lấy phần mở rộng của file
 * @param {string} filePath 
 * @returns {string} Extension (vd: .txt)
 */
function getExtension(filePath) {
  _validateString(filePath);
  return path.extname(filePath);
}

/**
 * Lấy tên file (có hoặc không có extension)
 * @param {string} filePath 
 * @param {string} [ext] - Extension cần loại bỏ (nếu có)
 * @returns {string} Tên file
 */
function getBasename(filePath, ext) {
  _validateString(filePath);
  return path.basename(filePath, ext);
}

/**
 * Lấy đường dẫn thư mục chứa file
 * @param {string} filePath 
 * @returns {string} Đường dẫn thư mục
 */
function getDirname(filePath) {
  _validateString(filePath);
  return path.dirname(filePath);
}

/**
 * Kiểm tra đường dẫn có phải tuyệt đối không
 * @param {string} p 
 * @returns {boolean}
 */
function isAbsolute(p) {
  _validateString(p);
  return path.isAbsolute(p);
}

/**
 * Tính đường dẫn tương đối từ from đến to
 * @param {string} from 
 * @param {string} to 
 * @returns {string} Relative path
 */
function relativePath(from, to) {
  _validateString(from, 'from');
  _validateString(to, 'to');
  return path.relative(from, to);
}

module.exports = {
  normalizePath,
  joinPaths,
  resolvePath,
  getExtension,
  getBasename,
  getDirname,
  isAbsolute,
  relativePath
};