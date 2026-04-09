/**
 * Unit Tests cho Bài 5.1: Path Utilities 
 */
const pathUtils = require('../src/bai5_1_path_utilities');
const path = require('path');

describe('Bài 5.1: Path Utilities', () => {

  test('normalizePath() chuẩn hóa đường dẫn', () => {
    const input = 'folder//subfolder/../file.txt';
    // Kết quả mong đợi phụ thuộc OS, nên ta so sánh với chính logic của node path
    const expected = path.normalize(input);
    expect(pathUtils.normalizePath(input)).toBe(expected);
  });

  test('joinPaths() nối đường dẫn chính xác', () => {
    const result = pathUtils.joinPaths('a', 'b', 'c');
    const expected = path.join('a', 'b', 'c');
    expect(result).toBe(expected);
  });

  test('resolvePath() trả về đường dẫn tuyệt đối', () => {
    const result = pathUtils.resolvePath('test');
    expect(path.isAbsolute(result)).toBe(true);
  });

  test('getExtension() lấy đúng đuôi file', () => {
    expect(pathUtils.getExtension('image.png')).toBe('.png');
    expect(pathUtils.getExtension('readme')).toBe('');
  });

  test('getBasename() lấy tên file', () => {
    expect(pathUtils.getBasename('/path/to/file.txt')).toBe('file.txt');
    expect(pathUtils.getBasename('/path/to/file.txt', '.txt')).toBe('file');
  });

  test('getDirname() lấy thư mục cha', () => {
    const p = '/usr/local/bin';
    expect(pathUtils.getDirname(p)).toBe(path.dirname(p));
  });

  test('isAbsolute() kiểm tra đường dẫn tuyệt đối', () => {
    // '/foo' là absolute trên linux, nhưng relative trên windows (thiếu drive letter)
    // Để test đúng đa nền tảng, ta dùng path.resolve() để tạo absolute path chắc chắn
    const abs = path.resolve('file');
    expect(pathUtils.isAbsolute(abs)).toBe(true);
    expect(pathUtils.isAbsolute('relative/path')).toBe(false);
  });

  test('relativePath() tính đường dẫn tương đối', () => {
    const from = '/data/orandea/test/aaa';
    const to = '/data/orandea/impl/bbb';
    const expected = path.relative(from, to);
    expect(pathUtils.relativePath(from, to)).toBe(expected);
  });

  test('throw error khi input không phải string', () => {
    expect(() => pathUtils.normalizePath(123)).toThrow('path must be a string');
    expect(() => pathUtils.joinPaths('a', null)).toThrow('All paths must be strings');
  });
});