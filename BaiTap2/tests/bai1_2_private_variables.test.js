/**
 * Unit Tests cho Bài 1.2: Private Variables
 */
const { createBankAccount } = require('../src/bai1_2_private_variables');

describe('Bài 1.2: Private Variables (Bank Account)', () => {

  describe('Initialization (Khởi tạo)', () => {
    test('khởi tạo với số dư mặc định là 0', () => {
      const account = createBankAccount();
      expect(account.getBalance()).toBe(0);
      expect(account.getTransactionHistory()).toEqual([]);
    });

    test('khởi tạo với số dư ban đầu', () => {
      const account = createBankAccount(100);
      expect(account.getBalance()).toBe(100);
      
      const history = account.getTransactionHistory();
      expect(history).toHaveLength(1);
      expect(history[0].type).toBe('initial');
      expect(history[0].amount).toBe(100);
    });

    test('throw error nếu số dư ban đầu âm hoặc không phải số', () => {
      expect(() => createBankAccount(-50)).toThrow('Initial balance must be a non-negative number');
      expect(() => createBankAccount('100')).toThrow('Initial balance must be a non-negative number');
    });
  });

  describe('deposit() - Gửi tiền', () => {
    test('gửi tiền thành công và cập nhật số dư', () => {
      const account = createBankAccount(50);
      account.deposit(100);
      expect(account.getBalance()).toBe(150);
    });

    test('throw error khi gửi số tiền âm hoặc bằng 0', () => {
      const account = createBankAccount();
      expect(() => account.deposit(0)).toThrow('Deposit amount must be a positive number');
      expect(() => account.deposit(-10)).toThrow('Deposit amount must be a positive number');
    });
  });

  describe('withdraw() - Rút tiền', () => {
    test('rút tiền thành công và cập nhật số dư', () => {
      const account = createBankAccount(100);
      account.withdraw(40);
      expect(account.getBalance()).toBe(60);
    });

    test('throw error khi rút quá số dư (Insufficient funds)', () => {
      const account = createBankAccount(50);
      expect(() => account.withdraw(100)).toThrow('Insufficient funds');
    });

    test('throw error khi rút số tiền âm hoặc bằng 0', () => {
      const account = createBankAccount(100);
      expect(() => account.withdraw(-20)).toThrow('Withdraw amount must be a positive number');
    });
  });

  describe('getTransactionHistory() - Lịch sử giao dịch', () => {
    test('lưu đúng lịch sử giao dịch gửi/rút', () => {
      const account = createBankAccount(100);
      account.deposit(50);
      account.withdraw(30);

      const history = account.getTransactionHistory();
      expect(history).toHaveLength(3); // 1 initial + 1 deposit + 1 withdraw
      
      // Kiểm tra chi tiết giao dịch deposit
      expect(history[1].type).toBe('deposit');
      expect(history[1].amount).toBe(50);
      expect(history[1].balanceAfter).toBe(150);
      
      // Kiểm tra chi tiết giao dịch withdraw
      expect(history[2].type).toBe('withdraw');
      expect(history[2].amount).toBe(30);
      expect(history[2].balanceAfter).toBe(120);
    });

    test('bảo vệ tính đóng gói (encapsulation) của history', () => {
      const account = createBankAccount(100);
      const history = account.getTransactionHistory();
      
      // Người dùng cố tình hack bằng cách sửa đổi mảng history trả về
      history.push({ type: 'hack', amount: 999999 });
      
      // Lấy lại history từ account, phải đảm bảo mảng gốc KHÔNG bị thay đổi
      const safeHistory = account.getTransactionHistory();
      expect(safeHistory).toHaveLength(1); 
      expect(safeHistory[0].type).toBe('initial');
    });
  });
});