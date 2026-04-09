const crypto = require('crypto');

/**
 * Bài 10.2: Token Manager (JWT-like implementation)
 * @module tokenManager
 */

// Helper: Base64Url Encode (thay thế +, / bằng -, _)
function base64UrlEncode(obj) {
  const str = JSON.stringify(obj);
  return Buffer.from(str).toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

// Helper: Base64Url Decode
function base64UrlDecode(str) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) {
    str += '=';
  }
  return JSON.parse(Buffer.from(str, 'base64').toString());
}

/**
 * Tạo Token (JWT format)
 * @param {Object} payload 
 * @param {string} secret 
 * @param {Object} options - { expiresIn: '1h' (string not supported here, use seconds or ms) } -> { expiresIn: 3600 (seconds) }
 */
function generateToken(payload, secret, options = {}) {
  const header = { alg: 'HS256', typ: 'JWT' };
  
  const now = Math.floor(Date.now() / 1000);
  const data = { ...payload, iat: now };
  
  if (options.expiresIn) {
    data.exp = now + options.expiresIn; // expiresIn in seconds
  }

  const encodedHeader = base64UrlEncode(header);
  const encodedPayload = base64UrlEncode(data);

  const signature = crypto
    .createHmac('sha256', secret)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

/**
 * Verify Token
 * @param {string} token 
 * @param {string} secret 
 * @returns {Object} Payload nếu valid
 * @throws {Error} Nếu invalid hoặc expired
 */
function verifyToken(token, secret) {
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Invalid token format');
  }

  const [encodedHeader, encodedPayload, signature] = parts;

  // Re-calculate signature
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  if (signature !== expectedSignature) {
    throw new Error('Invalid signature');
  }

  const payload = base64UrlDecode(encodedPayload);

  // Check Expiration
  if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
    throw new Error('Token expired');
  }

  return payload;
}

/**
 * Decode token (không verify signature)
 * @param {string} token 
 * @returns {Object} Payload
 */
function decodeToken(token) {
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    return base64UrlDecode(parts[1]);
  } catch (e) {
    return null;
  }
}

/**
 * Kiểm tra token hết hạn chưa
 * @param {string} token 
 * @returns {boolean}
 */
function isExpired(token) {
  const payload = decodeToken(token);
  if (!payload || !payload.exp) return false;
  return payload.exp < Math.floor(Date.now() / 1000);
}

/**
 * Refresh token (Tạo token mới nếu token cũ valid và sắp hết hạn hoặc user muốn refresh)
 * @param {string} token 
 * @param {string} secret 
 * @param {number} extendSeconds 
 */
function refreshToken(token, secret, extendSeconds = 3600) {
  try {
    // Verify trước, chấp nhận expired (để refresh) thì cần logic khác, 
    // ở đây ta giả định token còn hạn hoặc vừa hết hạn nhưng signature phải đúng.
    // Để đơn giản: ta decode, verify signature thủ công (bỏ qua check exp trong verifyToken)
    
    const parts = token.split('.');
    const [encodedHeader, encodedPayload, signature] = parts;
    
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

    if (signature !== expectedSignature) {
      throw new Error('Invalid signature');
    }

    const payload = base64UrlDecode(encodedPayload);
    // Xóa iat, exp cũ
    delete payload.iat;
    delete payload.exp;

    return generateToken(payload, secret, { expiresIn: extendSeconds });
  } catch (error) {
    throw new Error(`Cannot refresh token: ${error.message}`);
  }
}

module.exports = {
  generateToken,
  verifyToken,
  decodeToken,
  isExpired,
  refreshToken
};