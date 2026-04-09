const fs = require('fs');
const readline = require('readline');

/**
 * Bài 3.3: CSV Stream Processor
 * Module xử lý CSV thủ công bằng Streams & Readline
 * @module csvProcessor
 */

/**
 * Parse CSV thành mảng Objects (Promise based)
 * @param {string} filePath 
 * @returns {Promise<Object[]>}
 */
function parseCSVStream(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    let headers = null;

    const fileStream = fs.createReadStream(filePath);
    fileStream.on('error', (err) => reject(new Error(`File error: ${err.message}`)));

    const rl = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity
    });

    rl.on('line', (line) => {
      if (!line.trim()) return; // Bỏ qua dòng trống

      // Tách CSV cơ bản bằng dấu phẩy
      // Lưu ý: Cách này chưa handle trường hợp dấu phẩy nằm trong ngoặc kép "a,b",c
      const values = line.split(',');

      if (!headers) {
        headers = values.map(h => h.trim());
      } else {
        const obj = {};
        headers.forEach((header, index) => {
          // Gán value tương ứng, nếu thiếu thì null
          obj[header] = values[index] ? values[index].trim() : null; 
        });
        results.push(obj);
      }
    });

    rl.on('close', () => resolve(results));
    rl.on('error', (err) => reject(err));
  });
}

/**
 * Ghi array objects ra file CSV
 * @param {string} filePath 
 * @param {Object[]} data 
 * @param {string[]} headers 
 */
async function writeCSVStream(filePath, data, headers) {
  const writeStream = fs.createWriteStream(filePath);
  
  try {
    // Ghi header
    const headerLine = headers.join(',') + '\n';
    if (!writeStream.write(headerLine)) {
      await new Promise(r => writeStream.once('drain', r));
    }

    // Ghi từng dòng
    for (const item of data) {
      const line = headers.map(h => item[h] || '').join(',') + '\n';
      if (!writeStream.write(line)) {
         await new Promise(r => writeStream.once('drain', r));
      }
    }
    
    writeStream.end();
    await new Promise((resolve, reject) => {
      writeStream.on('finish', resolve);
      writeStream.on('error', reject);
    });
  } catch (error) {
    throw new Error(`Write CSV failed: ${error.message}`);
  }
}

/**
 * Lọc CSV và ghi ra file mới (Stream-to-Stream logic giả lập)
 */
async function filterCSV(inputPath, outputPath, filterFn) {
  try {
    const data = await parseCSVStream(inputPath); // Đọc vào RAM (đơn giản hóa)
    
    // Nếu file quá lớn, nên dùng logic transform stream, 
    // nhưng ở đây ta tái sử dụng hàm parse có sẵn để clean code.
    const filteredData = data.filter(filterFn);
    
    if (data.length > 0) {
      const headers = Object.keys(data[0]);
      await writeCSVStream(outputPath, filteredData, headers);
    } else {
      await writeCSVStream(outputPath, [], []);
    }
  } catch (error) {
    throw new Error(`Filter CSV failed: ${error.message}`);
  }
}

/**
 * Transform CSV và ghi ra file mới
 */
async function transformCSV(inputPath, outputPath, transformFn) {
  try {
    const data = await parseCSVStream(inputPath);
    const transformedData = data.map(transformFn);
    
    if (transformedData.length > 0) {
      const headers = Object.keys(transformedData[0]);
      await writeCSVStream(outputPath, transformedData, headers);
    }
  } catch (error) {
    throw new Error(`Transform CSV failed: ${error.message}`);
  }
}

/**
 * Tổng hợp dữ liệu CSV (Aggregate)
 * @param {string} filePath 
 * @param {string} groupByField - Trường để nhóm (ví dụ: 'category')
 * @param {Object} aggregations - Config (vd: { price: 'sum', quantity: 'avg' })
 */
async function aggregateCSV(filePath, groupByField, aggregations) {
  try {
    const data = await parseCSVStream(filePath);
    const groups = {};

    // 1. Grouping
    for (const item of data) {
      const key = item[groupByField];
      if (!groups[key]) groups[key] = [];
      groups[key].push(item);
    }

    // 2. Aggregating
    const result = [];
    for (const key in groups) {
      const items = groups[key];
      const aggregatedItem = { [groupByField]: key };

      for (const [field, op] of Object.entries(aggregations)) {
        const values = items.map(i => parseFloat(i[field]) || 0);
        
        if (op === 'sum') {
          aggregatedItem[`${field}_sum`] = values.reduce((a, b) => a + b, 0);
        } else if (op === 'avg') {
          const sum = values.reduce((a, b) => a + b, 0);
          aggregatedItem[`${field}_avg`] = values.length ? sum / values.length : 0;
        } else if (op === 'min') {
           aggregatedItem[`${field}_min`] = Math.min(...values);
        } else if (op === 'max') {
           aggregatedItem[`${field}_max`] = Math.max(...values);
        }
      }
      result.push(aggregatedItem);
    }
    return result;
  } catch (error) {
    throw new Error(`Aggregate CSV failed: ${error.message}`);
  }
}

module.exports = {
  parseCSVStream,
  writeCSVStream,
  filterCSV,
  transformCSV,
  aggregateCSV
};