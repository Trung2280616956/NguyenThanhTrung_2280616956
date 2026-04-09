const fs = require('fs');
const zlib = require('zlib');
const { pipeline } = require('stream/promises'); // Node.js v15+ support pipeline promise

/**
 * Bài 3.2: Stream Utilities
 * Module xử lý Streams và Pipeline
 * @module streamUtilities
 */

/**
 * Copy file sử dụng Stream (tiết kiệm RAM)
 * @param {string} src - File nguồn
 * @param {string} dest - File đích
 */
async function copyFileWithStream(src, dest) {
  const readStream = fs.createReadStream(src);
  const writeStream = fs.createWriteStream(dest);
  
  try {
    await pipeline(readStream, writeStream);
  } catch (error) {
    throw new Error(`Copy failed: ${error.message}`);
  }
}

/**
 * Đọc file lớn từng chunk
 * @param {string} filePath 
 * @param {Function} onChunk - Callback(chunk)
 */
async function readLargeFile(filePath, onChunk) {
  const readStream = fs.createReadStream(filePath);
  
  try {
    for await (const chunk of readStream) {
      onChunk(chunk);
    }
  } catch (error) {
    throw new Error(`Read error: ${error.message}`);
  }
}

/**
 * Ghi file lớn từ một data generator
 * @param {string} filePath 
 * @param {Generator|Iterable} dataGenerator 
 */
async function writeLargeFile(filePath, dataGenerator) {
  const writeStream = fs.createWriteStream(filePath);
  
  try {
    for (const data of dataGenerator) {
      // write trả về false nếu buffer đầy (backpressure)
      const canWrite = writeStream.write(data);
      if (!canWrite) {
        // Chờ sự kiện 'drain' để tiếp tục ghi
        await new Promise(resolve => writeStream.once('drain', resolve));
      }
    }
    writeStream.end();
    // Chờ stream đóng hẳn
    await new Promise((resolve, reject) => {
      writeStream.on('finish', resolve);
      writeStream.on('error', reject);
    });
  } catch (error) {
    writeStream.destroy(); // Dọn dẹp nếu lỗi
    throw new Error(`Write error: ${error.message}`);
  }
}

/**
 * Transform Stream Wrapper (Biến đổi dữ liệu đi qua)
 * @param {ReadableStream} input 
 * @param {Function} transformFn - Hàm biến đổi (chunk) => chunk
 * @returns {TransformStream}
 */
async function transformStream(input, output, transformFn) {
  const { Transform } = require('stream');
  
  const transformer = new Transform({
    transform(chunk, encoding, callback) {
      try {
        const transformed = transformFn(chunk);
        callback(null, transformed);
      } catch (err) {
        callback(err);
      }
    }
  });

  try {
    await pipeline(input, transformer, output);
  } catch (error) {
    throw new Error(`Transform failed: ${error.message}`);
  }
}

/**
 * Kết nối nhiều streams (Pipeline)
 * @param {Array<Stream>} streams 
 */
async function pipelineAsync(streams) {
  try {
    await pipeline(...streams);
  } catch (error) {
    throw new Error(`Pipeline failed: ${error.message}`);
  }
}

/**
 * Nén file (gzip)
 */
async function compressFile(src, dest) {
  try {
    await pipeline(
      fs.createReadStream(src),
      zlib.createGzip(),
      fs.createWriteStream(dest)
    );
  } catch (error) {
    throw new Error(`Compression failed: ${error.message}`);
  }
}

/**
 * Giải nén file (gunzip)
 */
async function decompressFile(src, dest) {
  try {
    await pipeline(
      fs.createReadStream(src),
      zlib.createGunzip(),
      fs.createWriteStream(dest)
    );
  } catch (error) {
    throw new Error(`Decompression failed: ${error.message}`);
  }
}

module.exports = {
  copyFileWithStream,
  readLargeFile,
  writeLargeFile,
  transformStream,
  pipelineAsync,
  compressFile,
  decompressFile
};