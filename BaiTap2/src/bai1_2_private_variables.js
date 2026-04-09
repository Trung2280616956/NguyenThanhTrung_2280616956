/**
 * Bài 1.2: Private Variables (Bank Account)
 * Sử dụng Closure để tạo các biến private, bảo vệ dữ liệu ngân hàng
 * @module bankAccount
 */

/**
 * Tạo tài khoản ngân hàng với biến private
 * @param {number} initialBalance - Số dư ban đầu (mặc định là 0)
 * @returns {Object} Các phương thức thao tác với tài khoản
 * @throws {Error} Nếu số dư ban đầu âm hoặc không hợp lệ
 */
function createBankAccount(initialBalance = 0) {
  // Validate đầu vào
  if (typeof initialBalance !== 'number' || initialBalance < 0) {
    throw new Error('Initial balance must be a non-negative number');
  }

  // --- PRIVATE VARIABLES ---
  // Các biến này được bảo vệ bởi closure, không thể truy cập trực tiếp từ bên ngoài
  let balance = initialBalance;
  const history = [];

  // Ghi nhận số dư ban đầu nếu có
  if (initialBalance > 0) {
    history.push({
      type: 'initial',
      amount: initialBalance,
      date: new Date().toISOString(),
      balanceAfter: balance
    });
  }
  // -----------------------

  return {
    /**
     * Gửi tiền vào tài khoản
     * @param {number} amount - Số tiền gửi
     * @returns {number} Số dư mới
     */
    deposit: function(amount) {
      if (typeof amount !== 'number' || amount <= 0) {
        throw new Error('Deposit amount must be a positive number');
      }
      balance += amount;
      history.push({
        type: 'deposit',
        amount,
        date: new Date().toISOString(),
        balanceAfter: balance
      });
      return balance;
    },

    /**
     * Rút tiền khỏi tài khoản
     * @param {number} amount - Số tiền rút
     * @returns {number} Số dư mới
     */
    withdraw: function(amount) {
      if (typeof amount !== 'number' || amount <= 0) {
        throw new Error('Withdraw amount must be a positive number');
      }
      if (amount > balance) {
        throw new Error('Insufficient funds'); // Không đủ tiền
      }
      balance -= amount;
      history.push({
        type: 'withdraw',
        amount,
        date: new Date().toISOString(),
        balanceAfter: balance
      });
      return balance;
    },

    /**
     * Lấy số dư hiện tại
     * @returns {number}
     */
    getBalance: function() {
      return balance;
    },

    /**
     * Lấy lịch sử giao dịch
     * @returns {Array} Bản sao của mảng lịch sử
     */
    getTransactionHistory: function() {
      // Best Practice: Trả về một bản sao (shallow copy) của mảng
      // Để tránh trường hợp người dùng push/pop trực tiếp vào mảng kết quả làm hỏng data private
      return [...history];
    }
  };
}

module.exports = {
  createBankAccount
};