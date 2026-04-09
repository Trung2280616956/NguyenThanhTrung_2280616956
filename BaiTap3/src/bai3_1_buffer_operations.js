/**
 * Bài 3.1: Buffer Operations Module
 * Module xử lý dữ liệu nhị phân (Binary Data)
 * @module bufferOperations
 */

/**
 * Tạo buffer với kích thước cố định (được điền 0)
 * @param {number} size - Kích thước buffer (bytes)
 * @returns {Buffer}
 */
function createBuffer(size) {
  try {
    return Buffer.alloc(size);
  } catch (error) {
    throw new Error(`Failed to create buffer: ${error.message}`);
  }
}

/**
 * Tạo buffer từ chuỗi
 * @param {string} str - Chuỗi input
 * @param {string} encoding - Mã hóa (utf8, base64, hex...)
 * @returns {Buffer}
 */
function fromString(str, encoding = 'utf8') {
  try {
    return Buffer.from(str, encoding);
  } catch (error) {
    throw new Error(`Failed to create buffer from string: ${error.message}`);
  }
}

/**
 * Chuyển buffer thành chuỗi
 * @param {Buffer} buffer 
 * @param {string} encoding 
 * @returns {string}
 */
function toString(buffer, encoding = 'utf8') {
  if (!Buffer.isBuffer(buffer)) throw new Error('Input must be a Buffer');
  return buffer.toString(encoding);
}

/**
 * Nối nhiều buffer lại với nhau
 * @param {Buffer[]} buffers - Mảng các buffer
 * @returns {Buffer}
 */
function concat(buffers) {
  if (!Array.isArray(buffers)) throw new Error('Input must be an array of Buffers');
  return Buffer.concat(buffers);
}

/**
 * So sánh 2 buffer
 * @param {Buffer} buf1 
 * @param {Buffer} buf2 
 * @returns {number} -1, 0, hoặc 1
 */
function compare(buf1, buf2) {
  if (!Buffer.isBuffer(buf1) || !Buffer.isBuffer(buf2)) {
    throw new Error('Inputs must be Buffers');
  }
  return Buffer.compare(buf1, buf2);
}

/**
 * Copy dữ liệu từ source sang target
 * @param {Buffer} source 
 * @param {Buffer} target 
 * @returns {number} Số bytes đã copy
 */
function copy(source, target) {
  if (!Buffer.isBuffer(source) || !Buffer.isBuffer(target)) {
    throw new Error('Inputs must be Buffers');
  }
  return source.copy(target);
}

/**
 * Cắt buffer (tạo view mới, không copy vùng nhớ)
 * @param {Buffer} buffer 
 * @param {number} start 
 * @param {number} end 
 * @returns {Buffer}
 */
function slice(buffer, start, end) {
  if (!Buffer.isBuffer(buffer)) throw new Error('Input must be a Buffer');
  // subarray là best practice thay thế cho slice trong Buffer
  return buffer.subarray(start, end);
}

module.exports = {
  createBuffer,
  fromString,
  toString,
  concat,
  compare,
  copy,
  slice
};