/**
 * Unit Tests cho Bài 5.2: System Info 
 */
const sysInfo = require('../src/bai5_2_system_info');
const os = require('os');
const fs = require('fs').promises;

// Mock modules
jest.mock('os');
jest.mock('fs', () => ({
  promises: {
    statfs: jest.fn()
  }
}));

describe('Bài 5.2: System Info', () => {
  
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('getCPUInfo trả về đúng cấu trúc', () => {
    const mockCPUs = [
      { model: 'Intel Core i7', speed: 3000 },
      { model: 'Intel Core i7', speed: 3000 }
    ];
    os.cpus.mockReturnValue(mockCPUs);

    const info = sysInfo.getCPUInfo();
    expect(info.model).toBe('Intel Core i7');
    expect(info.cores).toBe(2);
    expect(os.cpus).toHaveBeenCalled();
  });

  test('getMemoryInfo tính toán đúng', () => {
    os.totalmem.mockReturnValue(1000);
    os.freemem.mockReturnValue(200); // Used = 800

    const info = sysInfo.getMemoryInfo();
    expect(info.total).toBe(1000);
    expect(info.free).toBe(200);
    expect(info.used).toBe(800);
    expect(info.freePercentage).toBe('20.00%');
  });

  test('getOSInfo trả về thông tin OS', () => {
    os.type.mockReturnValue('Windows_NT');
    os.platform.mockReturnValue('win32');
    os.release.mockReturnValue('10.0.0');
    os.arch.mockReturnValue('x64');

    const info = sysInfo.getOSInfo();
    expect(info).toEqual({
      type: 'Windows_NT',
      platform: 'win32',
      release: '10.0.0',
      arch: 'x64'
    });
  });

  test('getUptime format thời gian', () => {
    // 3665 giây = 1h 1m 5s
    os.uptime.mockReturnValue(3665); 

    const info = sysInfo.getUptime();
    expect(info.seconds).toBe(3665);
    expect(info.readable).toBe('1h 1m');
  });

  test('getUserInfo trả về dữ liệu từ os', () => {
    const mockUser = { username: 'dev' };
    os.userInfo.mockReturnValue(mockUser);

    expect(sysInfo.getUserInfo()).toBe(mockUser);
  });

  test('getUserInfo throw error khi lỗi', () => {
    os.userInfo.mockImplementation(() => { throw new Error('System error'); });
    expect(() => sysInfo.getUserInfo()).toThrow('Cannot get user info');
  });

  describe('getDiskUsage', () => {
    test('trả về dung lượng đĩa chính xác', async () => {
      // Mock statfs trả về: block size = 100, total blocks = 10, free = 2
      const mockStats = {
        bsize: 100,
        blocks: 10,
        bfree: 2,
        bavail: 1
      };
      fs.statfs.mockResolvedValue(mockStats);

      const usage = await sysInfo.getDiskUsage();
      
      expect(usage.total).toBe(1000); // 100 * 10
      expect(usage.free).toBe(200);   // 100 * 2
      expect(usage.available).toBe(100); // 100 * 1
    });

    test('throw error nếu fs.statfs lỗi', async () => {
      fs.statfs.mockRejectedValue(new Error('Drive not found'));
      await expect(sysInfo.getDiskUsage()).rejects.toThrow('Error checking disk usage');
    });
  });
});