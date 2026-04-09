/**
 * Unit Tests cho Bài 6.2: Error Handling Patterns
 */

const {
  tryCatch,
  safeJsonParse,
  safeJsonStringify,
  withRetry,
  withTimeout,
  withDefault,
  withDefaultAsync,
  validateType,
  validateSchema,
  catchIf,
  withLogging,
  withLoggingAsync,
  chainErrorHandlers,
  withFinally,
  memoizeWithErrorHandling
} = require('../src/bai6_2_error_handling_patterns');

describe('Bài 6.2: Error Handling Patterns', () => {

  describe('tryCatch', () => {
    test('Bắt error từ function', () => {
      const fn = () => {
        throw new Error('Test error');
      };
      const wrapped = tryCatch(fn);
      const result = wrapped();
      expect(result.error).toBeDefined();
      expect(result.success).toBe(false);
    });

    test('Return kết quả khi function thành công', () => {
      const fn = () => ({ value: 42 });
      const wrapped = tryCatch(fn);
      const result = wrapped();
      expect(result.value).toBe(42);
    });

    test('Sử dụng custom error handler', () => {
      const fn = () => {
        throw new Error('Test error');
      };
      const handler = (error) => `Handled: ${error.message}`;
      const wrapped = tryCatch(fn, handler);
      const result = wrapped();
      expect(result).toBe('Handled: Test error');
    });

    test('Throw error nếu fn không phải function', () => {
      expect(() => tryCatch(null)).toThrow('fn phải là function');
    });

    test('Pass arguments đến function', () => {
      const fn = (a, b) => a + b;
      const wrapped = tryCatch(fn);
      const result = wrapped(2, 3);
      expect(result).toBe(5);
    });
  });

  describe('safeJsonParse', () => {
    test('Parse JSON hợp lệ', () => {
      const json = '{"name": "John", "age": 30}';
      const result = safeJsonParse(json);
      expect(result.name).toBe('John');
      expect(result.age).toBe(30);
    });

    test('Trả về defaultValue khi parse fail', () => {
      const result = safeJsonParse('invalid json', { default: true });
      expect(result).toEqual({ default: true });
    });

    test('Trả về null khi parse fail (mặc định)', () => {
      const result = safeJsonParse('invalid json');
      expect(result).toBeNull();
    });

    test('Trả về defaultValue khi input không phải string', () => {
      const result = safeJsonParse(123, []);
      expect(result).toEqual([]);
    });

    test('Parse array JSON', () => {
      const json = '[1, 2, 3]';
      const result = safeJsonParse(json);
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(3);
    });
  });

  describe('safeJsonStringify', () => {
    test('Stringify object hợp lệ', () => {
      const obj = { name: 'John', age: 30 };
      const result = safeJsonStringify(obj);
      expect(result).toBe('{"name":"John","age":30}');
    });

    test('Stringify array', () => {
      const arr = [1, 2, 3];
      const result = safeJsonStringify(arr);
      expect(result).toBe('[1,2,3]');
    });

    test('Trả về defaultValue khi stringify fail', () => {
      const circular = {};
      circular.self = circular;
      const result = safeJsonStringify(circular, 'ERROR');
      expect(result).toBe('ERROR');
    });

    test('Mặc định defaultValue là "{}"', () => {
      const circular = {};
      circular.self = circular;
      const result = safeJsonStringify(circular);
      expect(result).toBe('{}');
    });
  });

  describe('withRetry', () => {
    test('Thành công ở lần thứ nhất', async () => {
      const fn = jest.fn(async () => 'success');
      const result = await withRetry(fn);
      expect(result).toBe('success');
      expect(fn).toHaveBeenCalledTimes(1);
    });

    test('Retry sau khi fail', async () => {
      let attempt = 0;
      const fn = async () => {
        attempt++;
        if (attempt < 3) throw new Error('Fail');
        return 'success';
      };
      const result = await withRetry(fn, 3);
      expect(result).toBe('success');
      expect(attempt).toBe(3);
    });

    test('Throw error sau khi vượt quá maxRetries', async () => {
      const fn = async () => {
        throw new Error('Always fail');
      };
      await expect(withRetry(fn, 2, 10)).rejects.toThrow('Always fail');
    });

    test('Delay tăng exponentially', async () => {
      const times = [];
      let attempt = 0;
      const fn = async () => {
        times.push(Date.now());
        attempt++;
        if (attempt < 3) throw new Error('Fail');
      };
      await withRetry(fn, 3, 20);
      expect(times.length).toBe(3);
    });

    test('Throw error nếu fn không phải function', async () => {
      await expect(withRetry(null)).rejects.toThrow('fn phải là function');
    });

    test('Mặc định retries là 3', async () => {
      let attempt = 0;
      const fn = async () => {
        attempt++;
        throw new Error('Fail');
      };
      try {
        await withRetry(fn);
      } catch (e) {
        // Expected
      }
      expect(attempt).toBe(3);
    });
  });

  describe('withTimeout', () => {
    test('Resolve nếu promise hoàn thành trước timeout', async () => {
      const promise = new Promise(resolve => setTimeout(() => resolve('done'), 50));
      const result = await withTimeout(promise, 200);
      expect(result).toBe('done');
    });

    test('Reject nếu promise quá chậm', async () => {
      const promise = new Promise(resolve => setTimeout(() => resolve('done'), 200));
      await expect(withTimeout(promise, 50)).rejects.toThrow('Timeout');
    });

    test('Throw error nếu ms không hợp lệ', () => {
      const promise = Promise.resolve();
      expect(() => withTimeout(promise, -1)).toThrow('ms phải là số không âm');
    });

    test('Throw error nếu không phải Promise', async () => {
      await expect(withTimeout('not a promise', 100)).rejects.toThrow('Tham số đầu tiên phải là Promise');
    });
  });

  describe('withDefault', () => {
    test('Return kết quả khi function thành công', () => {
      const fn = () => 42;
      const result = withDefault(fn, 0);
      expect(result).toBe(42);
    });

    test('Return default value khi function throw', () => {
      const fn = () => {
        throw new Error('Error');
      };
      const result = withDefault(fn, 0);
      expect(result).toBe(0);
    });

    test('Default value là null (mặc định)', () => {
      const fn = () => {
        throw new Error('Error');
      };
      const result = withDefault(fn);
      expect(result).toBeNull();
    });
  });

  describe('withDefaultAsync', () => {
    test('Return kết quả khi function thành công', async () => {
      const fn = async () => 42;
      const result = await withDefaultAsync(fn, 0);
      expect(result).toBe(42);
    });

    test('Return default value khi function reject', async () => {
      const fn = async () => {
        throw new Error('Error');
      };
      const result = await withDefaultAsync(fn, 0);
      expect(result).toBe(0);
    });
  });

  describe('validateType', () => {
    test('Pass khi type đúng', () => {
      expect(() => validateType('hello', 'string', 'name')).not.toThrow();
      expect(() => validateType(42, 'number', 'age')).not.toThrow();
    });

    test('Throw TypeError khi type sai', () => {
      expect(() => validateType(42, 'string')).toThrow(TypeError);
    });

    test('Detect array type', () => {
      expect(() => validateType([1, 2, 3], 'array')).not.toThrow();
    });

    test('Error message bao gồm field name', () => {
      try {
        validateType(42, 'string', 'email');
      } catch (error) {
        expect(error.message).toContain('email');
      }
    });
  });

  describe('validateSchema', () => {
    test('Pass khi schema hợp lệ', () => {
      const obj = { name: 'John', age: 30 };
      const schema = { name: 'string', age: 'number' };
      expect(() => validateSchema(obj, schema)).not.toThrow();
    });

    test('Throw error khi field type sai', () => {
      const obj = { name: 'John', age: '30' };
      const schema = { name: 'string', age: 'number' };
      expect(() => validateSchema(obj, schema)).toThrow();
    });

    test('Allow null values', () => {
      const obj = { name: 'John', age: null };
      const schema = { name: 'string', age: 'number' };
      expect(() => validateSchema(obj, schema)).not.toThrow();
    });

    test('Throw error nếu input không phải object', () => {
      expect(() => validateSchema(null, {})).toThrow('obj phải là object');
    });
  });

  describe('catchIf', () => {
    test('Catch error khi predicate true', async () => {
      const promise = Promise.reject(new TypeError('Type error'));
      const handler = (error) => 'Handled';
      const result = await catchIf(promise, handler, (e) => e instanceof TypeError);
      expect(result).toBe('Handled');
    });

    test('Re-throw error khi predicate false', async () => {
      const promise = Promise.reject(new TypeError('Type error'));
      const handler = (error) => 'Handled';
      await expect(
        catchIf(promise, handler, (e) => e instanceof ReferenceError)
      ).rejects.toThrow(TypeError);
    });
  });

  describe('withLogging', () => {
    const consoleLog = jest.spyOn(console, 'log').mockImplementation();
    const consoleError = jest.spyOn(console, 'error').mockImplementation();

    afterEach(() => {
      consoleLog.mockClear();
      consoleError.mockClear();
    });

    test('Log success', () => {
      const fn = () => 42;
      withLogging(fn, 'Test');
      expect(consoleLog).toHaveBeenCalledWith('✓ Test succeeded');
    });

    test('Log error', () => {
      const fn = () => {
        throw new Error('Failed');
      };
      try {
        withLogging(fn, 'Test');
      } catch (e) {
        // Expected
      }
      expect(consoleError).toHaveBeenCalled();
    });
  });

  describe('withLoggingAsync', () => {
    const consoleLog = jest.spyOn(console, 'log').mockImplementation();
    const consoleError = jest.spyOn(console, 'error').mockImplementation();

    afterEach(() => {
      consoleLog.mockClear();
      consoleError.mockClear();
    });

    test('Log success', async () => {
      const fn = async () => 42;
      await withLoggingAsync(fn, 'Test');
      expect(consoleLog).toHaveBeenCalledWith('✓ Test succeeded');
    });

    test('Log error', async () => {
      const fn = async () => {
        throw new Error('Failed');
      };
      try {
        await withLoggingAsync(fn, 'Test');
      } catch (e) {
        // Expected
      }
      expect(consoleError).toHaveBeenCalled();
    });
  });

  describe('chainErrorHandlers', () => {
    test('Sử dụng handler đầu tiên thành công', async () => {
      const promise = Promise.reject(new Error('Error'));
      const handler1 = () => 'Handled by 1';
      const handler2 = () => 'Handled by 2';
      const result = await chainErrorHandlers(promise, [handler1, handler2]);
      expect(result).toBe('Handled by 1');
    });

    test('Thử handler kế tiếp nếu handler trước fail', async () => {
      const promise = Promise.reject(new Error('Error'));
      const handler1 = () => {
        throw new Error('Handler 1 failed');
      };
      const handler2 = () => 'Handled by 2';
      const result = await chainErrorHandlers(promise, [handler1, handler2]);
      expect(result).toBe('Handled by 2');
    });

    test('Re-throw khi tất cả handler fail', async () => {
      const promise = Promise.reject(new Error('Original error'));
      const handler1 = () => {
        throw new Error('Handler 1 failed');
      };
      try {
        await chainErrorHandlers(promise, [handler1]);
        fail('Should have thrown');
      } catch (error) {
        expect(error.message).toBe('Original error');
      }
    });
  });

  describe('withFinally', () => {
    test('Chạy finally sau success', async () => {
      const finallyFn = jest.fn();
      const promise = Promise.resolve('success');
      const result = await withFinally(promise, finallyFn);
      expect(result).toBe('success');
      expect(finallyFn).toHaveBeenCalled();
    });

    test('Chạy finally sau error', async () => {
      const finallyFn = jest.fn();
      const promise = Promise.reject(new Error('Error'));
      await expect(withFinally(promise, finallyFn)).rejects.toThrow();
      expect(finallyFn).toHaveBeenCalled();
    });

    test('Throw error nếu finallyFn không phải function', () => {
      expect(() => withFinally(Promise.resolve(), null)).toThrow('finallyFn phải là function');
    });
  });

  describe('memoizeWithErrorHandling', () => {
    test('Cache kết quả thành công', () => {
      const fn = jest.fn(() => 42);
      const memoized = memoizeWithErrorHandling(fn);
      expect(memoized(1, 2)).toBe(42);
      expect(memoized(1, 2)).toBe(42);
      expect(fn).toHaveBeenCalledTimes(1);
    });

    test('Throw error khi function fail', () => {
      const fn = () => {
        throw new Error('Failed');
      };
      const memoized = memoizeWithErrorHandling(fn);
      expect(() => memoized()).toThrow('Failed');
    });

    test('Cache error (throw lại)', () => {
      let callCount = 0;
      const fn = () => {
        callCount++;
        throw new Error('Failed');
      };
      const memoized = memoizeWithErrorHandling(fn);
      try {
        memoized();
      } catch (e) {
        // Expected
      }
      try {
        memoized();
      } catch (e) {
        // Expected
      }
      expect(callCount).toBe(1);
    });
  });

});
