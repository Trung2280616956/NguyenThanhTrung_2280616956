/**
 * Unit Tests cho Bài 2.3: JSON File Handler
 */
const jsonHandler = require('../src/bai2_3_json_file_handler');
const fs = require('fs').promises;

jest.mock('fs', () => ({
  promises: {
    readFile: jest.fn(),
    writeFile: jest.fn(),
  },
}));

describe('Bài 2.3: JSON File Handler', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('readJsonAsync', () => {
    test('đọc và parse JSON thành công', async () => {
      const mockData = { name: 'Test' };
      fs.readFile.mockResolvedValue(JSON.stringify(mockData));

      const result = await jsonHandler.readJsonAsync('data.json');
      expect(result).toEqual(mockData);
    });

    test('throw error nếu JSON invalid', async () => {
      fs.readFile.mockResolvedValue('{ name: "Broken"'); // Thiếu đóng ngoặc
      
      await expect(jsonHandler.readJsonAsync('bad.json'))
        .rejects.toThrow('Invalid JSON format');
    });
  });

  describe('writeJsonAsync', () => {
    test('ghi JSON thành công', async () => {
      const data = { a: 1 };
      await jsonHandler.writeJsonAsync('out.json', data);
      
      expect(fs.writeFile).toHaveBeenCalledWith(
        'out.json', 
        JSON.stringify(data), 
        'utf8'
      );
    });

    test('ghi JSON pretty print', async () => {
      const data = { a: 1 };
      await jsonHandler.writeJsonAsync('out.json', data, true);
      
      expect(fs.writeFile).toHaveBeenCalledWith(
        'out.json', 
        JSON.stringify(data, null, 2), 
        'utf8'
      );
    });
  });

  describe('updateJsonAsync', () => {
    test('cập nhật fields của object JSON', async () => {
      const current = { name: 'A', age: 10 };
      fs.readFile.mockResolvedValue(JSON.stringify(current));
      
      await jsonHandler.updateJsonAsync('user.json', { age: 11 });
      
      const expectedWrite = JSON.stringify({ name: 'A', age: 11 }, null, 2);
      expect(fs.writeFile).toHaveBeenCalledWith('user.json', expectedWrite, 'utf8');
    });
  });

  describe('queryJsonAsync', () => {
    test('tìm kiếm item trong mảng JSON', async () => {
      const db = [
        { id: 1, role: 'admin' },
        { id: 2, role: 'user' },
        { id: 3, role: 'user' }
      ];
      fs.readFile.mockResolvedValue(JSON.stringify(db));

      const results = await jsonHandler.queryJsonAsync('users.json', { role: 'user' });
      
      expect(results).toHaveLength(2);
      expect(results[0].id).toBe(2);
      expect(results[1].id).toBe(3);
    });

    test('throw error nếu data không phải array', async () => {
      fs.readFile.mockResolvedValue(JSON.stringify({ id: 1 }));
      
      await expect(jsonHandler.queryJsonAsync('config.json', { id: 1 }))
        .rejects.toThrow('Data is not an array');
    });
  });
});