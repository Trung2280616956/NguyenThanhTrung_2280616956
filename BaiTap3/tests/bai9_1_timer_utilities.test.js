/**
 * Unit Tests cho Bài 9.1: Timer Utilities
 */
const timerUtils = require('../src/bai9_1_timer_utilities');

describe('Bài 9.1: Timer Utilities', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('delay() chờ đủ thời gian', async () => {
    const promise = timerUtils.delay(1000);
    jest.advanceTimersByTime(1000);
    await expect(promise).resolves.toBeUndefined();
  });

  test('timeout() reject nếu quá giờ', async () => {
    // Task giả lập chạy mãi mãi
    const slowTask = new Promise(() => {}); 
    const promise = timerUtils.timeout(slowTask, 100);
    
    jest.advanceTimersByTime(100);
    
    await expect(promise).rejects.toThrow('Operation timed out');
  });

  test('timeout() resolve nếu task xong sớm', async () => {
    const fastTask = Promise.resolve('Done');
    const result = await timerUtils.timeout(fastTask, 1000);
    expect(result).toBe('Done');
  });

  test('debounce() chỉ chạy lần cuối', () => {
    const func = jest.fn();
    const debouncedFunc = timerUtils.debounce(func, 100);

    debouncedFunc();
    debouncedFunc();
    debouncedFunc(); // Gọi 3 lần liên tiếp

    jest.advanceTimersByTime(99);
    expect(func).not.toHaveBeenCalled(); // Chưa đủ 100ms

    jest.advanceTimersByTime(2); // Tổng 101ms
    expect(func).toHaveBeenCalledTimes(1); // Chỉ gọi 1 lần
  });

  test('throttle() giới hạn số lần gọi', () => {
    const func = jest.fn();
    const throttledFunc = timerUtils.throttle(func, 100);

    throttledFunc(); // Gọi lần 1 (Chạy ngay)
    throttledFunc(); // Gọi lần 2 (Bỏ qua vì đang throttle)
    throttledFunc(); // Gọi lần 3 (Bỏ qua)

    expect(func).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(100); // Hết thời gian throttle
    throttledFunc(); // Gọi lần 4 (Chạy)
    
    expect(func).toHaveBeenCalledTimes(2);
  });

  test('retry() thử lại với backoff', async () => {
    const func = jest.fn()
      .mockRejectedValueOnce(new Error('Fail 1'))
      .mockRejectedValueOnce(new Error('Fail 2'))
      .mockResolvedValue('Success');

    // Chuyển sang real timers hoặc dùng promise simulation cho async retry
    // Vì jest fake timers với async/await đôi khi phức tạp, ta dùng logic advance
    
    const promise = timerUtils.retry(func, { retries: 2, delay: 10, factor: 2 });
    
    // Retry 1: wait 10ms
    // Retry 2: wait 20ms
    // Tổng wait > 30ms
    
    // Lưu ý: với async/await và fake timers, cần flush promises
    // Cách đơn giản nhất là runAllTimers
    await jest.runAllTimersAsync();
    
    const result = await promise;
    expect(result).toBe('Success');
    expect(func).toHaveBeenCalledTimes(3);
  });
});