/**
 * Unit Tests cho Bài 2.2: Directory Operations
 */
const dirOps = require('../src/bai2_2_directory_operations');
const fs = require('fs').promises;
const fsOriginal = require('fs');
const path = require('path');

jest.mock('fs', () => ({
  promises: {
    mkdir: jest.fn(),
    rm: jest.fn(),
    readdir: jest.fn(),
    stat: jest.fn(),
  },
  watch: jest.fn()
}));

describe('Bài 2.2: Directory Operations', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createDirAsync', () => {
    test('tạo thư mục thành công', async () => {
      fs.mkdir.mockResolvedValue('/path/to/newdir');
      await dirOps.createDirAsync('newdir');
      expect(fs.mkdir).toHaveBeenCalledWith('newdir', { recursive: true });
    });
  });

  describe('removeDirAsync', () => {
    test('xóa thư mục thành công', async () => {
      fs.rm.mockResolvedValue();
      await dirOps.removeDirAsync('olddir');
      expect(fs.rm).toHaveBeenCalledWith('olddir', { recursive: true, force: true });
    });
  });

  describe('listFilesRecursiveAsync', () => {
    test('liệt kê file đệ quy', async () => {
      // Giả lập cấu trúc: root -> [file1.txt, subdir] -> subdir -> [file2.txt]
      
      // Mock readdir để trả về Dirent objects (giả lập { withFileTypes: true })
      fs.readdir
        .mockResolvedValueOnce([
          { name: 'file1.txt', isDirectory: () => false },
          { name: 'subdir', isDirectory: () => true }
        ]) // Lần gọi đầu (root)
        .mockResolvedValueOnce([
          { name: 'file2.txt', isDirectory: () => false }
        ]); // Lần gọi hai (subdir)

      const results = await dirOps.listFilesRecursiveAsync('/root');
      
      // Kết quả mong đợi là đường dẫn tuyệt đối (do dùng path.resolve)
      expect(results).toHaveLength(2);
      expect(results[0]).toContain('file1.txt');
      expect(results[1]).toContain('file2.txt');
    });
  });

  describe('getDirSizeAsync', () => {
    test('tính tổng size thư mục', async () => {
      // Cấu trúc: root -> [file1 (100b), subdir] -> subdir -> [file2 (200b)]
      fs.readdir
        .mockResolvedValueOnce([
          { name: 'file1', isDirectory: () => false },
          { name: 'subdir', isDirectory: () => true }
        ])
        .mockResolvedValueOnce([
          { name: 'file2', isDirectory: () => false }
        ]);

      fs.stat
        .mockResolvedValueOnce({ size: 100 }) // file1
        .mockResolvedValueOnce({ size: 200 }); // file2

      const size = await dirOps.getDirSizeAsync('/root');
      expect(size).toBe(300);
    });
  });

  describe('watchDirAsync', () => {
    test('khởi tạo watcher thành công', () => {
      const mockWatcher = { close: jest.fn() };
      fsOriginal.watch.mockReturnValue(mockWatcher);
      const callback = jest.fn();

      const watcher = dirOps.watchDirAsync('test-dir', callback);
      
      expect(fsOriginal.watch).toHaveBeenCalledWith('test-dir', expect.any(Function));
      expect(watcher).toBe(mockWatcher);
    });
  });
});