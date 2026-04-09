/**
 * Unit Tests cho Bài 10.1: Crypto Utilities
 */
const cryptoUtils = require('../src/bai10_1_crypto_utilities');

describe('Bài 10.1: Crypto Utilities', () => {

  test('hash() tạo chuỗi hash đúng', () => {
    const data = 'hello';
    const h1 = cryptoUtils.hash(data, 'sha256');
    const h2 = cryptoUtils.hash(data, 'sha256');
    expect(h1).toBe(h2);
    expect(h1.length).toBeGreaterThan(0);
  });

  test('hashPassword() và verifyPassword() hoạt động đúng', () => {
    const pass = 'SuperSecret123';
    const hashed = cryptoUtils.hashPassword(pass);
    
    expect(hashed).toContain(':'); // Format salt:hash
    
    // Verify đúng
    expect(cryptoUtils.verifyPassword(pass, hashed)).toBe(true);
    
    // Verify sai
    expect(cryptoUtils.verifyPassword('WrongPass', hashed)).toBe(false);
  });

  test('encrypt() và decrypt() khôi phục dữ liệu gốc', () => {
    const text = 'Sensitive Data';
    const key = 'my_secret_key';
    
    const encrypted = cryptoUtils.encrypt(text, key);
    expect(encrypted).not.toBe(text);
    expect(encrypted).toContain(':'); // Format iv:content

    const decrypted = cryptoUtils.decrypt(encrypted, key);
    expect(decrypted).toBe(text);
  });

  test('decrypt() thất bại với key sai', () => {
    const text = 'Data';
    const encrypted = cryptoUtils.encrypt(text, 'key1');
    
    // Decrypt với key khác sẽ ra rác hoặc throw error (tùy padding)
    try {
      const decrypted = cryptoUtils.decrypt(encrypted, 'key2');
      expect(decrypted).not.toBe(text);
    } catch (e) {
      // OpenSSL có thể throw error 'bad decrypt'
      expect(true).toBe(true);
    }
  });

  test('generateUUID() đúng format', () => {
    const uuid = cryptoUtils.generateUUID();
    // Regex UUID v4
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  });
});