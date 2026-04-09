/**
 * Tests cho Bài 14.1: Regex Utilities
 */

const {
  validateEmail,
  validatePhone,
  validatePassword,
  extractUrls,
  highlightMatches
} = require('../src/bai14_1_regex_utilities');

describe('Bài 14.1: Regex Utilities', () => {
  describe('validateEmail', () => {
    it('Nên validate email hợp lệ', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('bad@')).toBe(false);
    });
  });

  describe('validatePhone', () => {
    it('Nên validate số điện thoại VN 10 chữ số', () => {
      expect(validatePhone('0912345678')).toBe(true);
      expect(validatePhone('012345')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('Nên validate password mạnh', () => {
      expect(validatePassword('Abcde1!2')).toBe(true);
      expect(validatePassword('weakpass')).toBe(false);
      expect(validatePassword('Short1!')).toBe(false);
    });
  });

  describe('extractUrls', () => {
    it('Nên trích xuất urls trong chuỗi', () => {
      const text = 'Visit https://example.com and http://site.org or www.test.com/page';
      const urls = extractUrls(text);
      expect(urls.length).toBe(3);
      expect(urls).toContain('https://example.com');
    });
  });

  describe('highlightMatches', () => {
    it('Nên bọc matches trong <mark>', () => {
      const text = 'Hello world, hello!';
      const out = highlightMatches(text, /hello/i);
      expect(out.toLowerCase().includes('<mark>hello</mark>')).toBe(true);
    });
  });
});
