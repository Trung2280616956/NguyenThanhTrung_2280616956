/**
 * Unit Tests cho Bài 2.1: File Operations
 */
const fileOps = require('../src/bai2_1_file_operations');
const fs = require('fs').promises;

// Mock module fs.promises để tránh thao tác lên ổ cứng thật
jest.mock('fs', () => ({
  promises: {
    readFile: jest.fn(),
    writeFile: jest.fn(),
    appendFile: jest.fn(),
    unlink: jest.fn(),
    copyFile: jest.fn(),
    rename: jest.fn(),
    access: jest.fn(),
    stat: jest.fn(),
  },
}));

describe('Bài 2.1: File Operations Module', () => {
  
  afterEach(() => {
    jest.clearAllMocks(); // Reset mock sau mỗi bài test
  });

  describe('readFileAsync()', () => {
    test('đọc file thành công', async () => {
      // Giả lập fs.readFile trả về 'Hello content'
      fs.readFile.mockResolvedValue('Hello content');

      const result = await fileOps.readFileAsync('test.txt');
      
      expect(fs.readFile).toHaveBeenCalledWith('test.txt', 'utf8');
      expect(result).toBe('Hello content');
    });

    test('throw error khi đọc file thất bại', async () => {
      fs.readFile.mockRejectedValue(new Error('File not found'));

      await expect(fileOps.readFileAsync('missing.txt'))
        .rejects.toThrow('Error reading file: File not found');
    });
  });

  describe('writeFileAsync()', () => {
    test('ghi file thành công', async () => {
      fs.writeFile.mockResolvedValue();

      await fileOps.writeFileAsync('test.txt', 'New Content');

      expect(fs.writeFile).toHaveBeenCalledWith('test.txt', 'New Content', 'utf8');
    });

    test('throw error khi ghi file thất bại', async () => {
      fs.writeFile.mockRejectedValue(new Error('Permission denied'));

      await expect(fileOps.writeFileAsync('readonly.txt', 'content'))
        .rejects.toThrow('Error writing file: Permission denied');
    });
  });

  describe('appendFileAsync()', () => {
    test('append file thành công', async () => {
      fs.appendFile.mockResolvedValue();

      await fileOps.appendFileAsync('log.txt', '\nLog entry');

      expect(fs.appendFile).toHaveBeenCalledWith('log.txt', '\nLog entry', 'utf8');
    });
  });

  describe('deleteFileAsync()', () => {
    test('xóa file thành công', async () => {
      fs.unlink.mockResolvedValue();

      await fileOps.deleteFileAsync('temp.txt');

      expect(fs.unlink).toHaveBeenCalledWith('temp.txt');
    });

    test('throw error khi xóa file không tồn tại', async () => {
      fs.unlink.mockRejectedValue(new Error('ENOENT'));

      await expect(fileOps.deleteFileAsync('missing.txt'))
        .rejects.toThrow('Error deleting file: ENOENT');
    });
  });

  describe('copyFileAsync()', () => {
    test('copy file thành công', async () => {
      fs.copyFile.mockResolvedValue();

      await fileOps.copyFileAsync('source.txt', 'dest.txt');

      expect(fs.copyFile).toHaveBeenCalledWith('source.txt', 'dest.txt');
    });
  });

  describe('moveFileAsync()', () => {
    test('move file thành công', async () => {
      fs.rename.mockResolvedValue();

      await fileOps.moveFileAsync('old.txt', 'new.txt');

      expect(fs.rename).toHaveBeenCalledWith('old.txt', 'new.txt');
    });
  });

  describe('fileExistsAsync()', () => {
    test('trả về true nếu file tồn tại', async () => {
      fs.access.mockResolvedValue(); // access thành công

      const exists = await fileOps.fileExistsAsync('exists.txt');
      expect(exists).toBe(true);
    });

    test('trả về false nếu file không tồn tại (access throw error)', async () => {
      fs.access.mockRejectedValue(new Error('ENOENT'));

      const exists = await fileOps.fileExistsAsync('missing.txt');
      expect(exists).toBe(false);
    });
  });

  describe('getFileStatsAsync()', () => {
    test('trả về stats object khi thành công', async () => {
      const mockStats = { size: 1024, isFile: () => true };
      fs.stat.mockResolvedValue(mockStats);

      const stats = await fileOps.getFileStatsAsync('image.png');
      
      expect(fs.stat).toHaveBeenCalledWith('image.png');
      expect(stats).toEqual(mockStats);
    });

    test('throw error khi không lấy được stats', async () => {
      fs.stat.mockRejectedValue(new Error('Access denied'));

      await expect(fileOps.getFileStatsAsync('protected.file'))
        .rejects.toThrow('Error getting file stats: Access denied');
    });
  });

});