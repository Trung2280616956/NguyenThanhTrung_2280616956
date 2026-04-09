const crypto = require('crypto');

/**
 * Bài 10.1: Crypto Utilities
 * Module xử lý mã hóa, hashing và random
 * @module cryptoUtils
 */

/**
 * Băm dữ liệu (One-way hash)
 * @param {string} data - Dữ liệu cần băm
 * @param {string} algorithm - 'md5', 'sha256', 'sha512'
 * @returns {string} Hex string
 */
function hash(data, algorithm = 'sha256') {
  return crypto.createHash(algorithm).update(data).digest('hex');
}

/**
 * Hash Password an toàn (Sử dụng scrypt + salt)
 * @param {string} password 
 * @returns {string} Format: "salt:hash"
 */
function hashPassword(password) {
  // 1. Tạo salt ngẫu nhiên (16 bytes)
  const salt = crypto.randomBytes(16).toString('hex');
  
  // 2. Hash password với salt dùng scrypt (chống brute-force tốt hơn pbkdf2)
  // Key length 64 bytes
  const derivedKey = crypto.scryptSync(password, salt, 64);
  
  // 3. Trả về chuỗi kết hợp để lưu vào DB
  return `${salt}:${derivedKey.toString('hex')}`;
}

/**
 * Kiểm tra password
 * @param {string} password - Password người dùng nhập
 * @param {string} storedHash - Chuỗi "salt:hash" trong DB
 * @returns {boolean}
 */
function verifyPassword(password, storedHash) {
  const [salt, key] = storedHash.split(':');
  
  // Hash lại password nhập vào với salt cũ
  const derivedKeyBuffer = crypto.scryptSync(password, salt, 64);
  
  // So sánh key vừa tạo với key trong DB
  const keyBuffer = Buffer.from(key, 'hex');
  
  // Sử dụng timingSafeEqual để chống Timing Attacks
  return crypto.timingSafeEqual(derivedKeyBuffer, keyBuffer);
}

/**
 * Mã hóa dữ liệu (AES-256-CBC)
 * @param {string} data 
 * @param {string} key - Secret key
 * @returns {string} Format: "iv:encryptedData"
 */
function encrypt(data, key) {
  // Đảm bảo key đủ 32 bytes cho aes-256
  // Ta hash key đầu vào để lấy 32 bytes cố định
  const key32 = crypto.createHash('sha256').update(key).digest();
  
  // Tạo IV (Initialization Vector) ngẫu nhiên 16 bytes
  const iv = crypto.randomBytes(16);
  
  const cipher = crypto.createCipheriv('aes-256-cbc', key32, iv);
  
  let encrypted = cipher.update(data, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  return `${iv.toString('hex')}:${encrypted}`;
}

/**
 * Giải mã dữ liệu
 * @param {string} encryptedData - Format: "iv:encryptedData"
 * @param {string} key - Secret key
 * @returns {string} Original data
 */
function decrypt(encryptedData, key) {
  const [ivHex, dataHex] = encryptedData.split(':');
  
  const key32 = crypto.createHash('sha256').update(key).digest();
  const iv = Buffer.from(ivHex, 'hex');
  
  const decipher = crypto.createDecipheriv('aes-256-cbc', key32, iv);
  
  let decrypted = decipher.update(dataHex, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
}

/**
 * Tạo chuỗi random bytes (Hex)
 * @param {number} size 
 */
function generateRandomBytes(size = 16) {
  return crypto.randomBytes(size).toString('hex');
}

/**
 * Tạo UUID v4
 * @returns {string}
 */
function generateUUID() {
  // Node.js v14.17.0+ hỗ trợ native randomUUID
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback cho version cũ (tự implement theo chuẩn RFC 4122)
  return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
    (c ^ crypto.randomBytes(1)[0] & 15 >> c / 4).toString(16)
  );
}

module.exports = {
  hash,
  hashPassword,
  verifyPassword,
  encrypt,
  decrypt,
  generateRandomBytes,
  generateUUID
};