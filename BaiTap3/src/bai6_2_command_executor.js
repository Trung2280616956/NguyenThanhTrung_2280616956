const cp = require('child_process');
const util = require('util');
const path = require('path');

// Promisify exec để dùng async/await
const execPromise = util.promisify(cp.exec);

/**
 * Bài 6.2: Command Executor
 * Module thực thi lệnh hệ thống và script
 * @module commandExecutor
 */

/**
 * Thực thi command và trả về output (stdout)
 * @param {string} command - Lệnh cần chạy (vd: 'ls -la')
 * @returns {Promise<string>} Output của lệnh
 */
async function execAsync(command) {
  try {
    const { stdout, stderr } = await execPromise(command);
    if (stderr) {
      // Một số lệnh in warning ra stderr nhưng vẫn thành công, tùy ngữ cảnh
      // Ở đây ta coi stderr có nội dung là warning, vẫn trả về stdout
      // console.warn(stderr); 
    }
    return stdout.trim();
  } catch (error) {
    throw new Error(`Command failed: ${error.message}`);
  }
}

/**
 * Thực thi lệnh với timeout (tự kill nếu quá lâu)
 * @param {string} command 
 * @param {number} timeout - ms
 * @returns {Promise<string>}
 */
async function execWithTimeout(command, timeout) {
  try {
    const { stdout } = await execPromise(command, { timeout });
    return stdout.trim();
  } catch (error) {
    if (error.signal === 'SIGTERM' || error.killed) {
      throw new Error(`Command timed out after ${timeout}ms`);
    }
    throw new Error(`Command failed: ${error.message}`);
  }
}

/**
 * Spawn child process (tốt cho long-running process)
 * @param {string} command 
 * @param {string[]} args 
 * @returns {ChildProcess}
 */
function spawn(command, args = []) {
  // Trả về instance của ChildProcess để user tự handle stream
  return cp.spawn(command, args);
}

/**
 * Chạy file script (.js, .sh, .bat)
 * @param {string} scriptPath 
 * @returns {Promise<string>} Output
 */
async function runScript(scriptPath) {
  const ext = path.extname(scriptPath);
  let command = '';

  if (ext === '.js') {
    command = `node "${scriptPath}"`;
  } else if (ext === '.sh') {
    command = `bash "${scriptPath}"`;
  } else if (ext === '.bat' || ext === '.cmd') {
    command = `"${scriptPath}"`;
  } else {
    throw new Error(`Unsupported script type: ${ext}`);
  }

  return execAsync(command);
}

/**
 * Chạy nhiều lệnh song song
 * @param {string[]} commands 
 * @returns {Promise<string[]>} Mảng output
 */
async function parallelExec(commands) {
  const promises = commands.map(cmd => execAsync(cmd));
  return Promise.all(promises);
}

/**
 * Pipe output của lệnh trước vào lệnh sau (cmd1 | cmd2)
 * @param {string[]} commands 
 * @returns {Promise<string>} Final output
 */
async function pipeCommands(commands) {
  if (commands.length === 0) return '';
  
  // Nối các lệnh bằng dấu pipe '|' của shell
  // Lưu ý: Cách này phụ thuộc vào shell của OS (bash/cmd)
  const pipeStr = commands.join(' | ');
  return execAsync(pipeStr);
}

module.exports = {
  execAsync,
  execWithTimeout,
  spawn,
  runScript,
  parallelExec,
  pipeCommands
};