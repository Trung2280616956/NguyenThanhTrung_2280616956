/**
 * Tests cho Bài 13.2: Reactive Data
 */

const { reactive, watch, computed } = require('../src/bai13_2_reactive_data');

describe('Bài 13.2: Reactive Data', () => {
  describe('reactive & watch', () => {
    it('Nên gọi watcher khi property thay đổi', () => {
      const obj = reactive({ x: 1 });
      let called = false;
      watch(obj, 'x', (newVal, oldVal) => {
        called = true;
        expect(oldVal).toBe(1);
        expect(newVal).toBe(2);
      });
      obj.x = 2;
      expect(called).toBe(true);
    });

    it('Nên không gọi watcher khi gán cùng giá trị', () => {
      const obj = reactive({ v: 5 });
      let called = false;
      watch(obj, 'v', () => { called = true; });
      obj.v = 5;
      expect(called).toBe(false);
    });

    it('Nên trả về hàm hủy đăng ký từ watch', () => {
      const obj = reactive({ t: 1 });
      let called = 0;
      const off = watch(obj, 't', () => { called++; });
      obj.t = 2;
      off();
      obj.t = 3;
      expect(called).toBe(1);
    });
  });

  describe('computed', () => {
    it('Nên compute giá trị ban đầu và update khi dependencies thay đổi', () => {
      const state = reactive({ a: 1, b: 2 });
      const comp = computed([
        { target: state, prop: 'a' },
        { target: state, prop: 'b' }
      ], () => state.a + state.b);

      expect(comp.get()).toBe(3);
      state.a = 3;
      expect(comp.get()).toBe(5);
      comp.dispose();
    });
  });
});
