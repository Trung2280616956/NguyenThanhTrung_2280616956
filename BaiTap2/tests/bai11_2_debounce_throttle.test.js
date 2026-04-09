/**
 * Tests cho bai11_2_debounce_throttle
 */

const {
  debounce,
  throttle,
  debounceWithCancel,
  throttleAdvanced
} = require('../src/bai11_2_debounce_throttle');

describe('Bài 11.2: Debounce & Throttle', () => {
  jest.useFakeTimers();

  describe('Debounce', () => {
    test('Nên delay gọi function cho đến khi ngừng trigger', () => {
      const fn = jest.fn();
      const debounced = debounce(fn, 100);

      debounced('call1');
      debounced('call2');
      debounced('call3');

      expect(fn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith('call3');
    });

    test('Nên reset timer khi trigger lại', () => {
      const fn = jest.fn();
      const debounced = debounce(fn, 100);

      debounced('call1');
      jest.advanceTimersByTime(50);
      debounced('call2');
      jest.advanceTimersByTime(50);
      expect(fn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith('call2');
    });

    test('Nên only call once khi triggered multiple times', () => {
      const fn = jest.fn();
      const debounced = debounce(fn, 100);

      for (let i = 0; i < 10; i++) {
        debounced(`call${i}`);
      }

      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1);
    });
  });

  describe('Throttle', () => {
    test('Nên giới hạn số lần gọi function', () => {
      const fn = jest.fn();
      const throttled = throttle(fn, 100);

      throttled('call1');
      expect(fn).toHaveBeenCalledTimes(1);

      throttled('call2');
      expect(fn).toHaveBeenCalledTimes(1); // Not called yet

      jest.advanceTimersByTime(100);
      throttled('call3');
      expect(fn).toHaveBeenCalledTimes(2);
    });

    test('Nên gọi lại sau khoảng thời gian limit', () => {
      const fn = jest.fn();
      const throttled = throttle(fn, 100);

      throttled('call1');
      jest.advanceTimersByTime(100);
      throttled('call2');

      expect(fn).toHaveBeenCalledTimes(2);
    });

    test('Nên work với multiple calls', () => {
      const fn = jest.fn();
      const throttled = throttle(fn, 100);

      throttled('call1');
      throttled('call2');
      throttled('call3');
      expect(fn).toHaveBeenCalledTimes(1);

      jest.advanceTimersByTime(100);
      throttled('call4');
      expect(fn).toHaveBeenCalledTimes(2);
    });
  });

  describe('Debounce with Cancel', () => {
    test('Nên cancel pending execution', () => {
      const fn = jest.fn();
      const debounced = debounceWithCancel(fn, 100);

      debounced('call1');
      debounced.cancel();
      jest.advanceTimersByTime(100);

      expect(fn).not.toHaveBeenCalled();
    });

    test('Nên gọi function sau khi cancel bị remove', () => {
      const fn = jest.fn();
      const debounced = debounceWithCancel(fn, 100);

      debounced('call1');
      jest.advanceTimersByTime(50);
      debounced.cancel();
      debounced('call2');

      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith('call2');
    });
  });

  describe('Throttle Advanced', () => {
    test('Nên respect leading option', () => {
      const fn = jest.fn();
      const throttled = throttleAdvanced(fn, 100, { leading: false });

      throttled('call1');
      expect(fn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1);
    });

    test('Nên respect trailing option', () => {
      const fn = jest.fn();
      const throttled = throttleAdvanced(fn, 100, { trailing: false });

      throttled('call1');
      expect(fn).toHaveBeenCalledTimes(1);

      throttled('call2');
      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1); // No trailing call
    });

    test('Nên support cả leading và trailing', () => {
      const fn = jest.fn();
      const throttled = throttleAdvanced(fn, 100, {
        leading: true,
        trailing: true
      });

      throttled('call1');
      expect(fn).toHaveBeenCalledTimes(1); // Leading

      throttled('call2');
      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(2); // Trailing
    });
  });
});
