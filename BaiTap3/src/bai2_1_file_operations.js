const fs = require('fs').promises;
const path = require('path');

/**
 * Bài 2.1: File Operations Module
 * * Module xử lý các thao tác file bất đồng bộ (Async)
 * @module fileOperations
 */

/**
 * Đọc nội dung file
 * @param {string} filePath - Đường dẫn đến file
 * @returns {Promise<string>} Nội dung file (utf8)
 * @throws {Error} Nếu không đọc được file
 */
async function readFileAsync(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return data;
  } catch (error) {
    throw new Error(`Error reading file: ${error.message}`);
  }
}

/**
 * Ghi nội dung vào file (Ghi đè nếu file tồn tại)
 * @param {string} filePath - Đường dẫn đến file
 * @param {string} content - Nội dung cần ghi
 * @returns {Promise<void>}
 * @throws {Error} Nếu không ghi được file
 */
async function writeFileAsync(filePath, content) {
  try {
    await fs.writeFile(filePath, content, 'utf8');
  } catch (error) {
    throw new Error(`Error writing file: ${error.message}`);
  }
}

/**
 * Thêm nội dung vào cuối file
 * @param {string} filePath - Đường dẫn đến file
 * @param {string} content - Nội dung cần thêm
 * @returns {Promise<void>}
 * @throws {Error} Nếu không ghi được file
 */
async function appendFileAsync(filePath, content) {
  try {
    await fs.appendFile(filePath, content, 'utf8');
  } catch (error) {
    throw new Error(`Error appending to file: ${error.message}`);
  }
}

/**
 * Xóa file
 * @param {string} filePath - Đường dẫn file cần xóa
 * @returns {Promise<void>}
 * @throws {Error} Nếu không xóa được file
 */
async function deleteFileAsync(filePath) {
  try {
    await fs.unlink(filePath);
  } catch (error) {
    throw new Error(`Error deleting file: ${error.message}`);
  }
}

/**
 * Copy file từ nguồn đến đích
 * @param {string} src - Đường dẫn file nguồn
 * @param {string} dest - Đường dẫn file đích
 * @returns {Promise<void>}
 * @throws {Error} Nếu copy thất bại
 */
async function copyFileAsync(src, dest) {
  try {
    // COPYFILE_EXCL: Error if operation would overwrite a file (optional flag, omitted here for standard behavior)
    await fs.copyFile(src, dest);
  } catch (error) {
    throw new Error(`Error copying file: ${error.message}`);
  }
}

/**
 * Di chuyển file (hoặc đổi tên)
 * @param {string} src - Đường dẫn nguồn
 * @param {string} dest - Đường dẫn đích
 * @returns {Promise<void>}
 * @throws {Error} Nếu di chuyển thất bại
 */
async function moveFileAsync(src, dest) {
  try {
    await fs.rename(src, dest);
  } catch (error) {
    throw new Error(`Error moving file: ${error.message}`);
  }
}

/**
 * Kiểm tra file có tồn tại hay không
 * @param {string} filePath - Đường dẫn file
 * @returns {Promise<boolean>} true nếu file tồn tại và có thể truy cập
 */
async function fileExistsAsync(filePath) {
  try {
    // fs.access sẽ throw error nếu file không tồn tại hoặc không có quyền truy cập
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Lấy thông tin chi tiết của file
 * @param {string} filePath - Đường dẫn file
 * @returns {Promise<Object>} Object chứa thông tin file (size, created time, etc.)
 * @throws {Error} Nếu không lấy được thông tin
 */
async function getFileStatsAsync(filePath) {
  try {
    const stats = await fs.stat(filePath);
    return stats;
  } catch (error) {
    throw new Error(`Error getting file stats: ${error.message}`);
  }
}

module.exports = {
  readFileAsync,
  writeFileAsync,
  appendFileAsync,
  deleteFileAsync,
  copyFileAsync,
  moveFileAsync,
  fileExistsAsync,
  getFileStatsAsync
};