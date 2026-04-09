/**
 * Unit Tests cho Bài 4.3: Logger System
 */
const Logger = require('../src/bai4_3_logger_system');
const fs = require('fs').promises;
const path = require('path');


jest.mock('fs', () => ({
  promises: {
    appendFile: jest.fn().mockResolvedValue(undefined)
  }
}));

describe('Bài 4.3: Logger System', () => {
  let logger;
  let consoleSpy;

  beforeEach(() => {
    logger = new Logger();
    // Mock console.log để không in rác ra màn hình test
    consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('setLevel hoạt động đúng', () => {
    logger.setLevel('warn');
    
    // Info < Warn nên không được log
    logger.info('Info message');
    expect(consoleSpy).not.toHaveBeenCalled();

    // Warn >= Warn nên được log
    logger.warn('Warn message');
    // console.warn chưa được spy, ta spy nó:
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    logger.warn('Warn message');
    expect(warnSpy).toHaveBeenCalled();
  });

  test('ghi log ra console đúng format', () => {
    logger.setLevel('debug');
    logger.debug('Test message', { id: 123 });

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringMatching(/\[DEBUG\] Test message {"id":123}/)
    );
  });

  test('ghi log ra file khi được cấu hình', async () => {
    logger.setLogFile('app.log');
    await logger.info('File message');

    expect(fs.appendFile).toHaveBeenCalledWith(
      'app.log',
      expect.stringMatching(/\[INFO\] File message/),
      'utf8'
    );
  });

  test('emit events khi log', (done) => {
    logger.on('error', (data) => {
      expect(data.message).toBe('Oops');
      expect(data.meta.code).toBe(500);
      done();
    });

    logger.error('Oops', { code: 500 });
  });

  test('không emit event nếu level thấp hơn config', () => {
    logger.setLevel('error');
    const spy = jest.fn();
    logger.on('info', spy);

    logger.info('Should not pass');
    expect(spy).not.toHaveBeenCalled();
  });

  test('throw error nếu set level sai', () => {
    expect(() => logger.setLevel('invalid')).toThrow('Invalid log level');
  });

  test('emit error event nếu ghi file thất bại', async () => {
    logger.setLogFile('readonly.log');
    fs.appendFile.mockRejectedValueOnce(new Error('Permission denied'));

    const errorSpy = jest.fn();
    logger.on('error', errorSpy); 
    // Lưu ý: đây là event 'error' của chính logger phát ra khi system fail, 
    // khác với logger.error() log business logic.

    await logger.info('Test write fail');
    
    expect(errorSpy).toHaveBeenCalled();
    expect(errorSpy.mock.calls[0][0].message).toMatch(/Failed to write to log file/);
  });
});