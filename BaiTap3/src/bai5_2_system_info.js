const os = require('os');
const fs = require('fs').promises;
const path = require('path');

/**
 * Bài 5.2: System Info Module
 * Lấy thông tin phần cứng và hệ điều hành
 * @module systemInfo
 */

/**
 * Lấy thông tin CPU
 * @returns {Object} Thông tin tóm tắt CPU
 */
function getCPUInfo() {
  const cpus = os.cpus();
  return {
    model: cpus[0].model,
    cores: cpus.length,
    speed: cpus[0].speed,
    details: cpus // Full details nếu cần
  };
}

/**
 * Lấy thông tin RAM (đơn vị: Bytes)
 * @returns {Object} total, free, used
 */
function getMemoryInfo() {
  const total = os.totalmem();
  const free = os.freemem();
  return {
    total,
    free,
    used: total - free,
    freePercentage: ((free / total) * 100).toFixed(2) + '%'
  };
}

/**
 * Lấy thông tin hệ điều hành
 * @returns {Object}
 */
function getOSInfo() {
  return {
    type: os.type(),       // vd: Windows_NT, Linux
    platform: os.platform(), // vd: win32, linux
    release: os.release(), // Version kernel
    arch: os.arch()        // x64, arm64
  };
}

/**
 * Lấy thông tin card mạng
 * @returns {Object}
 */
function getNetworkInterfaces() {
  return os.networkInterfaces();
}

/**
 * Lấy thời gian hoạt động của máy (Uptime)
 * @returns {Object} giây và định dạng đọc được
 */
function getUptime() {
  const uptimeSeconds = os.uptime();
  const hours = Math.floor(uptimeSeconds / 3600);
  const minutes = Math.floor((uptimeSeconds % 3600) / 60);
  
  return {
    seconds: uptimeSeconds,
    readable: `${hours}h ${minutes}m`
  };
}

/**
 * Lấy thông tin người dùng hiện tại
 * @returns {Object} username, homedir, shell
 */
function getUserInfo() {
  try {
    return os.userInfo();
  } catch (error) {
    throw new Error(`Cannot get user info: ${error.message}`);
  }
}

/**
 * Lấy dung lượng ổ đĩa (Sử dụng fs.statfs)
 * @param {string} [checkPath] - Đường dẫn ổ đĩa cần check (Mặc định: root)
 * @returns {Promise<Object>} total, free, available
 */
async function getDiskUsage(checkPath) {
  try {
    // Tự động detect root path nếu không truyền vào
    const targetPath = checkPath || (os.platform() === 'win32' ? 'C:\\' : '/');
    
    // fs.statfs có từ Node v18.15.0+
    if (!fs.statfs) {
      throw new Error('fs.statfs is not supported in this Node.js version');
    }

    const stats = await fs.statfs(targetPath);
    
    return {
      path: targetPath,
      total: stats.bsize * stats.blocks,
      free: stats.bsize * stats.bfree,
      available: stats.bsize * stats.bavail // Cho user thường (trừ reserved blocks)
    };
  } catch (error) {
    throw new Error(`Error checking disk usage: ${error.message}`);
  }
}

module.exports = {
  getCPUInfo,
  getMemoryInfo,
  getOSInfo,
  getNetworkInterfaces,
  getUptime,
  getUserInfo,
  getDiskUsage
};