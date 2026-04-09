/**
 * Tests cho bai8_1_module_pattern.js
 * Kiểm tra Module Pattern với Calculator
 */

const Calculator = require('../src/bai8_1_module_pattern');

describe('Bài 8.1: Module Pattern - Calculator', () => {
  beforeEach(() => {
    Calculator.clearHistory();
  });

  describe('Phép cộng (add)', () => {
    test('Nên cộng hai số dương', () => {
      const result = Calculator.add(5, 3);
      expect(result).toBe(8);
    });

    test('Nên cộng số dương và số âm', () => {
      const result = Calculator.add(10, -3);
      expect(result).toBe(7);
    });

    test('Nên ném lỗi nếu tham số không phải số', () => {
      expect(() => Calculator.add('a', 5)).toThrow('Tham số phải là một số hợp lệ');
    });
  });

  describe('Phép trừ (subtract)', () => {
    test('Nên trừ hai số', () => {
      const result = Calculator.subtract(10, 3);
      expect(result).toBe(7);
    });

    test('Nên xử lý kết quả âm', () => {
      const result = Calculator.subtract(3, 10);
      expect(result).toBe(-7);
    });

    test('Nên ném lỗi nếu tham số không hợp lệ', () => {
      expect(() => Calculator.subtract(5, undefined)).toThrow('Tham số phải là một số hợp lệ');
    });
  });

  describe('Phép nhân (multiply)', () => {
    test('Nên nhân hai số', () => {
      const result = Calculator.multiply(4, 5);
      expect(result).toBe(20);
    });

    test('Nên nhân với 0', () => {
      const result = Calculator.multiply(7, 0);
      expect(result).toBe(0);
    });

    test('Nên ném lỗi nếu tham số không hợp lệ', () => {
      expect(() => Calculator.multiply(5, null)).toThrow('Tham số phải là một số hợp lệ');
    });
  });

  describe('Phép chia (divide)', () => {
    test('Nên chia hai số', () => {
      const result = Calculator.divide(10, 2);
      expect(result).toBe(5);
    });

    test('Nên chia kết quả số thực', () => {
      const result = Calculator.divide(7, 2);
      expect(result).toBe(3.5);
    });

    test('Nên ném lỗi khi chia cho 0', () => {
      expect(() => Calculator.divide(5, 0)).toThrow('Không thể chia cho 0');
    });

    test('Nên ném lỗi nếu tham số không hợp lệ', () => {
      expect(() => Calculator.divide(10, 'b')).toThrow('Tham số phải là một số hợp lệ');
    });
  });

  describe('History Tracking', () => {
    test('Nên lưu lịch sử phép tính', () => {
      Calculator.add(2, 3);
      Calculator.subtract(5, 1);
      const history = Calculator.getHistory();
      expect(history.length).toBe(2);
      expect(history[0].operation).toBe('add');
      expect(history[1].operation).toBe('subtract');
    });

    test('Nên lưu operands và result chính xác', () => {
      Calculator.multiply(4, 5);
      const history = Calculator.getHistory();
      expect(history[0].operands).toEqual([4, 5]);
      expect(history[0].result).toBe(20);
    });

    test('Nên lấy phép tính cuối cùng (getLastOperation)', () => {
      Calculator.add(1, 2);
      Calculator.multiply(3, 4);
      const lastOp = Calculator.getLastOperation();
      expect(lastOp.operation).toBe('multiply');
      expect(lastOp.result).toBe(12);
    });

    test('Nên xóa toàn bộ lịch sử (clearHistory)', () => {
      Calculator.add(5, 3);
      Calculator.divide(10, 2);
      Calculator.clearHistory();
      expect(Calculator.getHistory().length).toBe(0);
    });

    test('Nên trả về null nếu không có lịch sử', () => {
      Calculator.clearHistory();
      expect(Calculator.getLastOperation()).toBeNull();
    });

    test('Nên đếm chính xác số phép tính (getOperationCount)', () => {
      Calculator.add(1, 1);
      Calculator.subtract(5, 2);
      Calculator.multiply(2, 3);
      expect(Calculator.getOperationCount()).toBe(3);
    });
  });

  describe('Private Methods', () => {
    test('Nên không thể truy cập private methods trực tiếp', () => {
      expect(Calculator._validate).toBeUndefined();
      expect(Calculator._addToHistory).toBeUndefined();
    });

    test('Nên bảo vệ history khỏi bị thay đổi từ bên ngoài', () => {
      Calculator.add(5, 3);
      const history1 = Calculator.getHistory();
      const originalResult = history1[0].result;
      history1[0].result = 999; // Thử thay đổi
      const history2 = Calculator.getHistory();
      expect(history2[0].result).toBe(originalResult); // Vẫn giữ giá trị cũ
      expect(history1).not.toBe(history2); // Phải là hai array khác nhau
    });
  });
});
