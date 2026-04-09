/**
 * Unit Tests cho Bài 3.2: Stream Utilities
 */
const streamUtils = require('../src/bai3_2_stream_utilities');
const fs = require('fs');
const path = require('path');
const { PassThrough } = require('stream');

const TEST_DIR = path.join(__dirname, 'test_streams_temp');

describe('Bài 3.2: Stream Utilities', () => {
  
  beforeAll(() => {
    // Tạo thư mục mới nếu chưa có
    if (!fs.existsSync(TEST_DIR)) {
      fs.mkdirSync(TEST_DIR);
    }
  });

  // --- SỬA ĐOẠN NÀY ---
  afterAll(async () => {
    // Hack cho Windows: Chờ 500ms để đảm bảo mọi file handle đã được OS giải phóng
    await new Promise(resolve => setTimeout(resolve, 500));

    if (fs.existsSync(TEST_DIR)) {
      try {
        // Thử xóa, thêm maxRetries để chắc chắn
        fs.rmSync(TEST_DIR, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
      } catch (error) {
        // Nếu vẫn lỗi thì log ra warning nhưng không làm fail test suite
        console.warn(`⚠️ Warning: Không thể xóa thư mục tạm: ${error.message}`);
      }
    }
  });
  // --------------------

  describe('copyFileWithStream()', () => {
    // ... (Giữ nguyên các test case bên dưới)
    const srcPath = path.join(TEST_DIR, 'source.txt');
    const destPath = path.join(TEST_DIR, 'dest.txt');

    test('copy nội dung file chính xác', async () => {
      const content = 'Hello Stream World';
      fs.writeFileSync(srcPath, content);

      await streamUtils.copyFileWithStream(srcPath, destPath);

      const result = fs.readFileSync(destPath, 'utf8');
      expect(result).toBe(content);
    });

    test('throw error nếu file nguồn không tồn tại', async () => {
      await expect(streamUtils.copyFileWithStream('non-existent.txt', destPath))
        .rejects.toThrow();
    });
  });

  describe('readLargeFile()', () => {
    const filePath = path.join(TEST_DIR, 'large_read.txt');

    test('đọc file và gọi callback cho từng chunk', async () => {
      const content = 'Chunk1Chunk2';
      fs.writeFileSync(filePath, content);

      const onChunk = jest.fn();
      await streamUtils.readLargeFile(filePath, onChunk);

      expect(onChunk).toHaveBeenCalled();
      const totalData = onChunk.mock.calls.map(args => args[0].toString()).join('');
      expect(totalData).toBe(content);
    });
  });

  describe('writeLargeFile()', () => {
    const filePath = path.join(TEST_DIR, 'large_write.txt');

    test('ghi file từ generator thành công', async () => {
      function* dataGenerator() {
        yield 'Line 1\n';
        yield 'Line 2\n';
        yield 'Line 3';
      }

      await streamUtils.writeLargeFile(filePath, dataGenerator());

      const content = fs.readFileSync(filePath, 'utf8');
      expect(content).toBe('Line 1\nLine 2\nLine 3');
    });
  });

  describe('transformStream()', () => {
    test('biến đổi dữ liệu qua stream', async () => {
      const input = new PassThrough();
      const output = new PassThrough();
      const toUpper = (chunk) => chunk.toString().toUpperCase();

      const transformPromise = streamUtils.transformStream(input, output, toUpper);
      
      input.write('hello');
      input.end();

      await transformPromise;

      let result = '';
      for await (const chunk of output) {
        result += chunk;
      }
      
      expect(result).toBe('HELLO');
    });
  });

  describe('pipelineAsync()', () => {
    test('kết nối các streams thành công', async () => {
      const source = new PassThrough();
      const dest = new PassThrough();
      let received = '';

      dest.on('data', (chunk) => { received += chunk; });

      const pipelinePromise = streamUtils.pipelineAsync([source, dest]);
      
      source.write('Pipeline Test');
      source.end();

      await pipelinePromise;
      expect(received).toBe('Pipeline Test');
    });
  });

  describe('Compression (compressFile & decompressFile)', () => {
    const originalFile = path.join(TEST_DIR, 'original.txt');
    const compressedFile = path.join(TEST_DIR, 'compressed.gz');
    const decompressedFile = path.join(TEST_DIR, 'restored.txt');

    test('nén và giải nén giữ nguyên nội dung', async () => {
      const content = 'Dữ liệu quan trọng cần nén. '.repeat(100);
      fs.writeFileSync(originalFile, content);

      await streamUtils.compressFile(originalFile, compressedFile);
      
      expect(fs.existsSync(compressedFile)).toBe(true);
      
      await streamUtils.decompressFile(compressedFile, decompressedFile);

      const restoredContent = fs.readFileSync(decompressedFile, 'utf8');
      expect(restoredContent).toBe(content);
    });

    test('throw error khi giải nén file lỗi', async () => {
      const badFile = path.join(TEST_DIR, 'bad.gz');
      fs.writeFileSync(badFile, 'Not a gzip file');
      const target = path.join(TEST_DIR, 'bad_out.txt');

      await expect(streamUtils.decompressFile(badFile, target))
        .rejects.toThrow();
    });
  });
});