/**
 * Tests cho Bài 13.1: Proxy Patterns
 */

const {
  createValidatedObject,
  createLoggingProxy,
  createCachingProxy,
  createPrivateProxy
} = require('../src/bai13_1_proxy_patterns');

describe('Bài 13.1: Proxy Patterns', () => {
  describe('createValidatedObject', () => {
    it('Nên validate theo schema kiểu string', () => {
      const obj = createValidatedObject({}, { age: 'number' });
      obj.age = 30;
      expect(obj.age).toBe(30);
      expect(() => { obj.age = 'x'; }).toThrow(TypeError);
    });

    it('Nên validate theo schema function', () => {
      const isPositive = v => typeof v === 'number' && v > 0;
      const obj = createValidatedObject({}, { count: isPositive });
      obj.count = 5;
      expect(obj.count).toBe(5);
      expect(() => { obj.count = -1; }).toThrow(TypeError);
    });

    it('Nên allow properties không có schema', () => {
      const obj = createValidatedObject({}, { name: 'string' });
      obj.other = { any: true };
      expect(obj.other).toEqual({ any: true });
    });
  });

  describe('createLoggingProxy', () => {
    it('Nên log get/set/delete actions', () => {
      const target = { a: 1 };
      const { proxy, logs } = createLoggingProxy(target);
      // get
      expect(proxy.a).toBe(1);
      // set
      proxy.b = 2;
      // delete
      delete proxy.a;

      expect(logs.some(l => l.startsWith('get:a'))).toBe(true);
      expect(logs.some(l => l.startsWith('set:b='))).toBe(true);
      expect(logs.some(l => l.startsWith('delete:a'))).toBe(true);
    });
  });

  describe('createCachingProxy', () => {
    it('Nên cache kết quả theo args', () => {
      let calls = 0;
      function slowAdd(a, b) { calls++; return a + b; }
      const cached = createCachingProxy(slowAdd);
      expect(cached(1, 2)).toBe(3);
      expect(cached(1, 2)).toBe(3);
      expect(calls).toBe(1);
      // cache Map should have an entry
      expect(cached.cache.size).toBe(1);
    });
  });

  describe('createPrivateProxy', () => {
    it('Nên ẩn các private properties khỏi get và enumeration', () => {
      const obj = { a: 1, _secret: 'shh', b: 2 };
      const p = createPrivateProxy(obj, ['_secret']);
      expect(p._secret).toBeUndefined();
      const keys = Object.keys(p);
      expect(keys.includes('_secret')).toBe(false);
      expect(' _secret' in p).toBe(false);
    });
  });
});
