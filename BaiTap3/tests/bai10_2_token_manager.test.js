/**
 * Unit Tests cho Bài 10.2: Token Manager
 */
const tokenManager = require('../src/bai10_2_token_manager');

describe('Bài 10.2: Token Manager', () => {
  const secret = 'test-secret';
  const payload = { userId: 1, role: 'admin' };

  test('generateToken() và verifyToken() hoạt động', () => {
    const token = tokenManager.generateToken(payload, secret);
    const decoded = tokenManager.verifyToken(token, secret);
    
    expect(decoded.userId).toBe(1);
    expect(decoded.role).toBe('admin');
    expect(decoded.iat).toBeDefined();
  });

  test('verifyToken() throw error nếu signature sai', () => {
    const token = tokenManager.generateToken(payload, secret);
    expect(() => tokenManager.verifyToken(token, 'wrong-secret'))
      .toThrow('Invalid signature');
  });

  test('verifyToken() throw error nếu expired', async () => {
    // Token hết hạn sau 1 giây (ở đây ta không thể chờ 1s trong unit test nhanh,
    // ta sẽ mock Date.now hoặc set expire âm)
    const token = tokenManager.generateToken(payload, secret, { expiresIn: -10 }); // Hết hạn 10s trước
    
    expect(() => tokenManager.verifyToken(token, secret))
      .toThrow('Token expired');
  });

  test('decodeToken() trả về payload mà không cần secret', () => {
    const token = tokenManager.generateToken(payload, secret);
    const decoded = tokenManager.decodeToken(token);
    expect(decoded.userId).toBe(1);
  });

  test('isExpired() kiểm tra đúng hạn', () => {
    const activeToken = tokenManager.generateToken(payload, secret, { expiresIn: 3600 });
    const expiredToken = tokenManager.generateToken(payload, secret, { expiresIn: -10 });
    
    expect(tokenManager.isExpired(activeToken)).toBe(false);
    expect(tokenManager.isExpired(expiredToken)).toBe(true);
  });

  test('refreshToken() tạo token mới', () => {
    const token = tokenManager.generateToken(payload, secret);
    const newToken = tokenManager.refreshToken(token, secret, 7200);
    
    const decoded = tokenManager.verifyToken(newToken, secret);
    expect(decoded.userId).toBe(1);
    expect(decoded.exp).toBeGreaterThan(decoded.iat + 3600); // Check extend time
  });
});