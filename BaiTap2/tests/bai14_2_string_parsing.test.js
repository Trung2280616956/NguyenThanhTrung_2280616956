/**
 * Tests cho Bài 14.2: String Parsing
 */

const {
  parseQueryString,
  buildQueryString,
  tokenize,
  parseTemplate
} = require('../src/bai14_2_string_parsing');

describe('Bài 14.2: String Parsing', () => {
  describe('parseQueryString', () => {
    it('Nên parse query từ URL đầy đủ', () => {
      const obj = parseQueryString('http://example.com/page?x=1&y=hello');
      expect(obj.x).toBe('1');
      expect(obj.y).toBe('hello');
    });

    it('Nên parse khi chỉ truyền query string', () => {
      const obj = parseQueryString('?a=1&b=2');
      expect(obj.a).toBe('1');
    });

    it('Nên return {} khi không có query', () => {
      expect(parseQueryString('http://a.com')).toEqual({});
    });
  });

  describe('buildQueryString', () => {
    it('Nên build query từ object', () => {
      expect(buildQueryString({ a: 1, b: 'x' })).toBe('?a=1&b=x');
    });

    it('Nên return empty string với invalid input', () => {
      expect(buildQueryString(null)).toBe('');
    });
  });

  describe('tokenize', () => {
    it('Nên tách số và toán tử', () => {
      const tokens = tokenize('12 + 3.5*(2-1)');
      expect(tokens).toEqual([12, '+', 3.5, '*', '(', 2, '-', 1, ')']);
    });

    it('Nên return [] với non-string', () => {
      expect(tokenize(null)).toEqual([]);
    });
  });

  describe('parseTemplate', () => {
    it('Nên replace simple placeholders', () => {
      const t = 'Hello, {{name}}!';
      expect(parseTemplate(t, { name: 'Anh' })).toBe('Hello, Anh!');
    });

    it('Nên support nested keys', () => {
      const t = 'Age: {{user.age}}';
      expect(parseTemplate(t, { user: { age: 30 } })).toBe('Age: 30');
    });

    it('Nên return empty string khi key missing', () => {
      expect(parseTemplate('Hi {{x}}', {})).toBe('Hi ');
    });
  });
});
