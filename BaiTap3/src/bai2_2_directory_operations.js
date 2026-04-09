const fs = require('fs').promises;
// fs.watch không có trong fs.promises, ta dùng bản thường
const fsOriginal = require('fs'); 
const path = require('path');

/**
 * Bài 2.2: Directory Operations Module
 * Module xử lý các thao tác thư mục và đệ quy
 * @module directoryOperations
 */

/**
 * Tạo thư mục (hỗ trợ tạo đệ quy, ví dụ: a/b/c)
 * @param {string} dirPath - Đường dẫn thư mục
 * @returns {Promise<string|undefined>}
 */
async function createDirAsync(dirPath) {
  try {
    // recursive: true giúp tạo cả các thư mục cha nếu chưa tồn tại
    return await fs.mkdir(dirPath, { recursive: true });
  } catch (error) {
    throw new Error(`Error creating directory: ${error.message}`);
  }
}

/**
 * Xóa thư mục (bao gồm cả nội dung bên trong)
 * @param {string} dirPath - Đường dẫn thư mục
 * @returns {Promise<void>}
 */
async function removeDirAsync(dirPath) {
  try {
    // recursive: true, force: true tương đương lệnh `rm -rf`
    await fs.rm(dirPath, { recursive: true, force: true });
  } catch (error) {
    throw new Error(`Error removing directory: ${error.message}`);
  }
}

/**
 * Liệt kê files/folders trong thư mục (chỉ cấp 1)
 * @param {string} dirPath - Đường dẫn thư mục
 * @returns {Promise<string[]>} Danh sách tên file/folder
 */
async function listFilesAsync(dirPath) {
  try {
    return await fs.readdir(dirPath);
  } catch (error) {
    throw new Error(`Error listing files: ${error.message}`);
  }
}

/**
 * Liệt kê tất cả files trong thư mục và thư mục con (Đệ quy)
 * @param {string} dirPath - Đường dẫn thư mục gốc
 * @returns {Promise<string[]>} Danh sách đường dẫn đầy đủ của các file
 */
async function listFilesRecursiveAsync(dirPath) {
  try {
    let results = [];
    const list = await fs.readdir(dirPath, { withFileTypes: true });

    for (const entry of list) {
      const fullPath = path.resolve(dirPath, entry.name);
      if (entry.isDirectory()) {
        const subFiles = await listFilesRecursiveAsync(fullPath);
        results = results.concat(subFiles);
      } else {
        results.push(fullPath);
      }
    }
    return results;
  } catch (error) {
    throw new Error(`Error listing recursive files: ${error.message}`);
  }
}

/**
 * Tìm files theo pattern (tên chứa chuỗi pattern)
 * @param {string} dirPath - Thư mục tìm kiếm
 * @param {string} pattern - Chuỗi cần tìm trong tên file
 * @returns {Promise<string[]>} Danh sách file phù hợp
 */
async function findFilesAsync(dirPath, pattern) {
  try {
    const allFiles = await listFilesRecursiveAsync(dirPath);
    return allFiles.filter(file => path.basename(file).includes(pattern));
  } catch (error) {
    throw new Error(`Error finding files: ${error.message}`);
  }
}

/**
 * Tính tổng kích thước thư mục (bytes)
 * @param {string} dirPath - Đường dẫn thư mục
 * @returns {Promise<number>} Tổng kích thước
 */
async function getDirSizeAsync(dirPath) {
  try {
    let totalSize = 0;
    const list = await fs.readdir(dirPath, { withFileTypes: true });

    for (const entry of list) {
      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory()) {
        totalSize += await getDirSizeAsync(fullPath);
      } else {
        const stats = await fs.stat(fullPath);
        totalSize += stats.size;
      }
    }
    return totalSize;
  } catch (error) {
    throw new Error(`Error calculating directory size: ${error.message}`);
  }
}

/**
 * Theo dõi thay đổi trong thư mục
 * @param {string} dirPath - Đường dẫn thư mục
 * @param {Function} callback - Hàm gọi khi có thay đổi (eventType, filename)
 * @returns {fs.FSWatcher} Đối tượng watcher để có thể close()
 */
function watchDirAsync(dirPath, callback) {
  try {
    // fs.watch không trả về Promise, nó trả về FSWatcher ngay lập tức
    const watcher = fsOriginal.watch(dirPath, (eventType, filename) => {
      if (filename) {
        callback(eventType, filename);
      }
    });
    return watcher;
  } catch (error) {
    throw new Error(`Error watching directory: ${error.message}`);
  }
}

module.exports = {
  createDirAsync,
  removeDirAsync,
  listFilesAsync,
  listFilesRecursiveAsync,
  findFilesAsync,
  getDirSizeAsync,
  watchDirAsync
};