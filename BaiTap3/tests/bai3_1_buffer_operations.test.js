/**
 * Unit Tests cho Bài 3.1: Buffer Operations
 */
const bufOps = require('../src/bai3_1_buffer_operations');

describe('Bài 3.1: Buffer Operations', () => {
  test('createBuffer tạo đúng size', () => {
    const buf = bufOps.createBuffer(10);
    expect(buf.length).toBe(10);
    expect(Buffer.isBuffer(buf)).toBe(true);
  });

  test('fromString và toString hoạt động đúng', () => {
    const str = 'Hello Node';
    const buf = bufOps.fromString(str);
    expect(bufOps.toString(buf)).toBe(str);
  });

  test('concat nối buffer chính xác', () => {
    const b1 = Buffer.from('Hello ');
    const b2 = Buffer.from('World');
    const result = bufOps.concat([b1, b2]);
    expect(result.toString()).toBe('Hello World');
  });

  test('compare so sánh đúng', () => {
    const b1 = Buffer.from('A');
    const b2 = Buffer.from('B');
    expect(bufOps.compare(b1, b2)).toBe(-1); // A trước B
    expect(bufOps.compare(b1, b1)).toBe(0);
  });

  test('slice cắt buffer', () => {
    const buf = Buffer.from('0123456789');
    const sliced = bufOps.slice(buf, 0, 5);
    expect(sliced.toString()).toBe('01234');
  });
});