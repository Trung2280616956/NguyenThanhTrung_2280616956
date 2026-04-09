/**
 * Unit Tests cho Bài 6.2: Command Executor
 */
const executor = require('../src/bai6_2_command_executor');
const cp = require('child_process');

// Mock toàn bộ module child_process
jest.mock('child_process');

describe('Bài 6.2: Command Executor', () => {
  
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('execAsync', () => {
    test('thực thi lệnh thành công và trả về stdout', async () => {
      // Mock exec: callback(error, stdout, stderr)
      cp.exec.mockImplementation((cmd, opts, cb) => {
        // execPromise dùng util.promisify nên ta cần mock đúng signature
        // cb là arg cuối cùng
        const callback = typeof opts === 'function' ? opts : cb;
        callback(null, { stdout: 'result\n', stderr: '' });
      });

      const output = await executor.execAsync('echo hello');
      expect(output).toBe('result');
      expect(cp.exec).toHaveBeenCalledWith('echo hello', expect.anything());
    });

    test('throw error khi lệnh thất bại', async () => {
      cp.exec.mockImplementation((cmd, cb) => {      
        // Callback style: (err, {stdout, stderr})
        const callback = arguments[arguments.length - 1];
        callback(new Error('Command not found'), { stdout: '', stderr: '' });
      });

      await expect(executor.execAsync('invalid_cmd'))
        .rejects.toThrow('Command failed');
    });
  });

  describe('execWithTimeout', () => {
    test('truyền timeout option vào exec', async () => {
      cp.exec.mockImplementation((cmd, opts, cb) => {
        cb(null, { stdout: 'done', stderr: '' });
      });

      await executor.execWithTimeout('sleep 1', 1000);
      
      expect(cp.exec).toHaveBeenCalledWith(
        'sleep 1', 
        expect.objectContaining({ timeout: 1000 }), 
        expect.any(Function)
      );
    });

    test('throw error timeout', async () => {
      cp.exec.mockImplementation((cmd, opts, cb) => {
        const err = new Error('Killed');
        err.killed = true; // Flag timeout của node exec
        cb(err, { stdout: '', stderr: '' });
      });

      await expect(executor.execWithTimeout('long_task', 100))
        .rejects.toThrow('Command timed out');
    });
  });

  describe('spawn', () => {
    test('gọi cp.spawn với đúng tham số', () => {
      const mockChild = { pid: 123 };
      cp.spawn.mockReturnValue(mockChild);

      const result = executor.spawn('node', ['-v']);
      
      expect(cp.spawn).toHaveBeenCalledWith('node', ['-v']);
      expect(result).toBe(mockChild);
    });
  });

  describe('runScript', () => {
    test('chạy script .js bằng node', async () => {
      // Mock exec success
      cp.exec.mockImplementation((cmd, cb) => cb(null, { stdout: 'ok', stderr: '' }));
      await executor.runScript('script.js');   
      // Check xem lệnh gọi có phải là 'node "script.js"' không
      const calledCmd = cp.exec.mock.calls[0][0]; 
      expect(calledCmd).toContain('node');
      expect(calledCmd).toContain('script.js');
    });

    test('throw error với extension không hỗ trợ', async () => {
      await expect(executor.runScript('image.png'))
        .rejects.toThrow('Unsupported script type');
    });
  });

  describe('parallelExec', () => {
    test('chạy tất cả lệnh và trả về mảng kết quả', async () => {
      cp.exec.mockImplementation((cmd, cb) => {
        cb(null, { stdout: `out_${cmd}`, stderr: '' });
      });

      const results = await executor.parallelExec(['cmd1', 'cmd2']);
      
      expect(results).toEqual(['out_cmd1', 'out_cmd2']);
      expect(cp.exec).toHaveBeenCalledTimes(2);
    });
  });

  describe('pipeCommands', () => {
    test('nối lệnh bằng pipe |', async () => {
      cp.exec.mockImplementation((cmd, cb) => {
        cb(null, { stdout: 'piped_result', stderr: '' });
      });

      await executor.pipeCommands(['ls', 'grep js']);
      
      expect(cp.exec).toHaveBeenCalledWith('ls | grep js', expect.anything());
    });
  });
});