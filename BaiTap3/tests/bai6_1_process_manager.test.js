
/**
 * Unit Tests cho Bài 6.1: Process Manager 
 */
const processManager = require('../src/bai6_1_process_manager');

describe('Bài 6.1: Process Manager', () => {
  // Backup env cũ để restore sau khi test
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('getProcessInfo trả về đúng schema', () => {
    const info = processManager.getProcessInfo();
    expect(info).toHaveProperty('pid');
    expect(info).toHaveProperty('platform');
    expect(info).toHaveProperty('version');
    expect(typeof info.uptime).toBe('number');
  });

  test('getMemoryUsage trả về memory usage object', () => {
    const mem = processManager.getMemoryUsage();
    expect(mem).toHaveProperty('rss');
    expect(mem).toHaveProperty('heapUsed');
  });

  test('getCPUUsage trả về cpu usage object', () => {
    const cpu = processManager.getCPUUsage();
    expect(cpu).toHaveProperty('user');
    expect(cpu).toHaveProperty('system');
  });

  test('get/set EnvVariable hoạt động đúng', () => {
    processManager.setEnvVariable('TEST_KEY', 'test_val');
    expect(processManager.getEnvVariable('TEST_KEY')).toBe('test_val');
    
    // Test case biên
    expect(processManager.getEnvVariable('NON_EXISTENT')).toBeUndefined();
  });

  test('setEnvVariable throw error nếu input sai', () => {
    expect(() => processManager.setEnvVariable(123, 'val')).toThrow();
    expect(() => processManager.setEnvVariable('key', 123)).toThrow();
  });

  test('onExit đăng ký event listener', () => {
    const spy = jest.spyOn(process, 'on').mockImplementation(() => {});
    const callback = () => {};
    
    processManager.onExit(callback);
    expect(spy).toHaveBeenCalledWith('exit', callback);
    
    spy.mockRestore();
  });

  test('onUncaughtException đăng ký event listener', () => {
    const spy = jest.spyOn(process, 'on').mockImplementation(() => {});
    const callback = () => {};
    
    processManager.onUncaughtException(callback);
    expect(spy).toHaveBeenCalledWith('uncaughtException', callback);
    
    spy.mockRestore();
  });
});