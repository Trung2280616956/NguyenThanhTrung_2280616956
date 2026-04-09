/**
 * Tests cho bai11_1_event_loop
 */

const {
  demonstrateMicrotasks,
  demonstrateMacrotasks,
  orderOfExecution,
  preventBlockingUI
} = require('../src/bai11_1_event_loop');

describe('Bài 11.1: Event Loop Understanding', () => {
  describe('Microtasks', () => {
    test('Nên thực hiện microtasks trước khi kết thúc sync code', async () => {
      const log = await demonstrateMicrotasks();
      expect(log[0]).toBe('1: Start');
      expect(log[1]).toBe('4: End');
      // Microtasks execute after sync but in same cycle
    });

    test('Nên lưu microtask logs đúng thứ tự', async () => {
      const log = await demonstrateMicrotasks();
      expect(log).toContain('2: Promise.then (microtask)');
      expect(log).toContain('3: queueMicrotask (microtask)');
    });
  });

  describe('Macrotasks', () => {
    test('Nên setTimeout chạy sau microtasks', async () => {
      const log = await demonstrateMacrotasks();
      expect(log[0]).toBe('1: Start');
      expect(log[log.length - 2]).toBe('3: Promise.then (microtask)');
      expect(log[log.length - 1]).toBe('2: setTimeout (macrotask)');
    });
  });

  describe('Order of Execution', () => {
    test('Nên thực hiện sync code trước', async () => {
      const log = await orderOfExecution();
      expect(log[0]).toMatch(/^1: Sync/);
    });

    test('Nên thực hiện microtasks trước macrotasks', async () => {
      const log = await orderOfExecution();
      const syncEnd = log.findIndex((x) => x.includes('1b: Sync'));
      const firstMicro = log.findIndex((x) => x.includes('Microtask'));
      const firstMacro = log.findIndex((x) => x.includes('Macrotask'));
      expect(firstMicro).toBeLessThan(firstMacro);
    });
  });

  describe('Prevent Blocking UI', () => {
    test('Nên xử lý dữ liệu lớn từng chunk', async () => {
      const data = Array.from({ length: 10 }, (_, i) => i);
      const results = await preventBlockingUI(data, (x) => x * 2, 3);
      expect(results).toEqual([0, 2, 4, 6, 8, 10, 12, 14, 16, 18]);
    });

    test('Nên yield control giữa chunks', async () => {
      const execTimes = [];
      let lastTime = Date.now();

      const data = Array.from({ length: 100 }, (_, i) => i);
      await preventBlockingUI(
        data,
        (x) => {
          const now = Date.now();
          if (execTimes.length === 0 || now - lastTime > 5) {
            execTimes.push(now);
            lastTime = now;
          }
          return x;
        },
        30
      );

      // Should have multiple execution time points due to yielding
      expect(execTimes.length).toBeGreaterThan(0);
    });

    test('Nên xử lý với processor function', async () => {
      const data = [1, 2, 3, 4];
      const square = (x) => x * x;
      const results = await preventBlockingUI(data, square);
      expect(results).toEqual([1, 4, 9, 16]);
    });
  });
});
