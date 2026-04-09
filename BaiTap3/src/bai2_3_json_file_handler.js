const fs = require('fs').promises;

/**
 * Bài 2.3: JSON File Handler
 * Module chuyên biệt để xử lý file dữ liệu JSON
 * @module jsonHandler
 */

/**
 * Đọc và parse file JSON
 * @param {string} filePath 
 * @returns {Promise<Object|Array>} Object hoặc Array từ JSON
 */
async function readJsonAsync(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(`File not found: ${filePath}`);
    }
    if (error instanceof SyntaxError) {
        throw new Error(`Invalid JSON format in: ${filePath}`);
    }
    throw error;
  }
}

/**
 * Ghi object/array vào file JSON
 * @param {string} filePath 
 * @param {Object|Array} data 
 * @param {boolean} pretty - Format code đẹp (indent 2 spaces)
 */
async function writeJsonAsync(filePath, data, pretty = false) {
  try {
    const jsonString = pretty 
      ? JSON.stringify(data, null, 2) 
      : JSON.stringify(data);
    await fs.writeFile(filePath, jsonString, 'utf8');
  } catch (error) {
    throw new Error(`Error writing JSON: ${error.message}`);
  }
}

/**
 * Cập nhật file JSON (Merge properties mới vào cũ)
 * @param {string} filePath 
 * @param {Object} updates - Object chứa thông tin cần update
 */
async function updateJsonAsync(filePath, updates) {
  try {
    const currentData = await readJsonAsync(filePath);
    
    // Kiểm tra nếu file chứa Array hay Object để xử lý phù hợp
    // Ở đây ta giả định root là Object. Nếu là Array, logic sẽ khác (vd: push item)
    if (typeof currentData !== 'object' || Array.isArray(currentData)) {
       throw new Error('Root of JSON must be an object to update fields');
    }

    const newData = { ...currentData, ...updates };
    await writeJsonAsync(filePath, newData, true);
    return newData;
  } catch (error) {
    throw error; // Re-throw để giữ nguyên message gốc
  }
}

/**
 * Merge nhiều file JSON thành một file duy nhất
 * @param {string[]} files - Mảng đường dẫn các file input
 * @param {string} outputPath - Đường dẫn file output
 */
async function mergeJsonFilesAsync(files, outputPath) {
  try {
    let mergedData = {};
    
    for (const file of files) {
      const data = await readJsonAsync(file);
      if (typeof data === 'object' && !Array.isArray(data)) {
        mergedData = { ...mergedData, ...data };
      }
    }
    
    await writeJsonAsync(outputPath, mergedData, true);
  } catch (error) {
    throw new Error(`Error merging files: ${error.message}`);
  }
}

/**
 * Tìm kiếm trong file JSON (Giả sử file chứa Mảng các Objects)
 * @param {string} filePath 
 * @param {Object} query - Object chứa điều kiện (vd: { id: 1 })
 * @returns {Promise<Array>} Mảng các kết quả tìm thấy
 */
async function queryJsonAsync(filePath, query) {
  try {
    const data = await readJsonAsync(filePath);
    
    if (!Array.isArray(data)) {
      throw new Error('Data is not an array, cannot query');
    }

    // Filter các item match với tất cả keys trong query
    return data.filter(item => {
      for (const key in query) {
        if (item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });
  } catch (error) {
    throw error;
  }
}

module.exports = {
  readJsonAsync,
  writeJsonAsync,
  updateJsonAsync,
  mergeJsonFilesAsync,
  queryJsonAsync
};