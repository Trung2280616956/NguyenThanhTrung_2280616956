/**
 * Phần 8.1: Module Pattern - Calculator
 * Tạo một module Calculator sử dụng IIFE (Immediately Invoked Function Expression)
 * với private methods và public methods
 */

/**
 * Calculator Module - sử dụng Module Pattern
 * Cung cấp các phương thức tính toán với history tracking
 * @returns {Object} Object chứa các public methods
 */
const Calculator = (function() {
  // Private variables
  const history = [];

  /**
   * Private method: Validate số
   * @param {number} num - Số cần validate
   * @returns {boolean} true nếu hợp lệ
   * @throws {Error} Nếu không phải là số
   */
  function _validate(num) {
    if (typeof num !== 'number' || isNaN(num)) {
      throw new Error('Tham số phải là một số hợp lệ');
    }
    return true;
  }

  /**
   * Private method: Lưu vào history
   * @param {string} operation - Phép toán
   * @param {Array} operands - Các toán hạng
   * @param {number} result - Kết quả
   */
  function _addToHistory(operation, operands, result) {
    const timestamp = new Date().toISOString();
    history.push({
      operation,
      operands,
      result,
      timestamp
    });
  }

  // Public methods
  return {
    /**
     * Phép cộng hai số
     * @param {number} a - Số thứ nhất
     * @param {number} b - Số thứ hai
     * @returns {number} Kết quả cộng
     */
    add(a, b) {
      _validate(a);
      _validate(b);
      const result = a + b;
      _addToHistory('add', [a, b], result);
      return result;
    },

    /**
     * Phép trừ hai số
     * @param {number} a - Số bị trừ
     * @param {number} b - Số trừ
     * @returns {number} Kết quả trừ
     */
    subtract(a, b) {
      _validate(a);
      _validate(b);
      const result = a - b;
      _addToHistory('subtract', [a, b], result);
      return result;
    },

    /**
     * Phép nhân hai số
     * @param {number} a - Số thứ nhất
     * @param {number} b - Số thứ hai
     * @returns {number} Kết quả nhân
     */
    multiply(a, b) {
      _validate(a);
      _validate(b);
      const result = a * b;
      _addToHistory('multiply', [a, b], result);
      return result;
    },

    /**
     * Phép chia hai số
     * @param {number} a - Số bị chia
     * @param {number} b - Số chia
     * @returns {number} Kết quả chia
     * @throws {Error} Nếu chia cho 0
     */
    divide(a, b) {
      _validate(a);
      _validate(b);
      if (b === 0) {
        throw new Error('Không thể chia cho 0');
      }
      const result = a / b;
      _addToHistory('divide', [a, b], result);
      return result;
    },

    /**
     * Lấy lịch sử các phép tính
     * @returns {Array} Mảng các phép tính đã thực hiện
     */
    getHistory() {
      return history.map(op => ({ ...op, operands: [...op.operands] }));
    },

    /**
     * Lấy thông tin chi tiết của lần tính toán cuối cùng
     * @returns {Object} Đối tượng chứa thông tin phép tính cuối cùng
     */
    getLastOperation() {
      if (history.length === 0) {
        return null;
      }
      return { ...history[history.length - 1] };
    },

    /**
     * Xóa toàn bộ lịch sử
     * @returns {void}
     */
    clearHistory() {
      history.length = 0;
    },

    /**
     * Lấy số lần phép tính đã thực hiện
     * @returns {number} Số lần tính toán
     */
    getOperationCount() {
      return history.length;
    }
  };
})();

module.exports = Calculator;
