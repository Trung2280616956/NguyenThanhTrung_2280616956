/**
 * Bài 13.2: Reactive Data
 * Đơn giản reactive system sử dụng Proxy và watch/computed
 */

const watchers = new WeakMap(); // target -> Map(prop -> Set(callback))

function getWatcherMap(target) {
  if (!watchers.has(target)) watchers.set(target, new Map());
  return watchers.get(target);
}

/**
 * Tạo reactive proxy cho object
 * @param {Object} target
 * @returns {Proxy}
 */
function reactive(target) {
  const proxy = new Proxy(target, {
    set(obj, prop, value, receiver) {
      const old = Reflect.get(obj, prop, receiver);
      const result = Reflect.set(obj, prop, value, receiver);
      if (old !== value) {
        // use receiver (the proxy) as the key since watchers are registered on the proxy
        const map = getWatcherMap(receiver);
        const set = map.get(prop);
        if (set) {
          for (const cb of set) cb(value, old);
        }
      }
      return result;
    }
  });

  return proxy;
}

/**
 * Đăng ký watcher cho object.prop
 * @param {Object} target
 * @param {string} prop
 * @param {Function} callback (newVal, oldVal)
 */
function watch(target, prop, callback) {
  const map = getWatcherMap(target);
  if (!map.has(prop)) map.set(prop, new Set());
  map.get(prop).add(callback);
  return () => map.get(prop).delete(callback);
}

/**
 * Tạo computed value. dependencies: array of { target, prop }
 * computeFn: () => value
 * Returns object with get() to retrieve current value
 */
function computed(dependencies, computeFn) {
  let value = computeFn();
  const unsub = [];
  const recompute = () => {
    const newVal = computeFn();
    value = newVal;
  };
  for (const { target, prop } of dependencies) {
    unsub.push(watch(target, prop, recompute));
  }
  return {
    get() { return value; },
    dispose() { unsub.forEach(u => u()); }
  };
}

module.exports = { reactive, watch, computed };
