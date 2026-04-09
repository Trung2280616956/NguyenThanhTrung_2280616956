/**
 * Phần 11.2: Debounce & Throttle
 * - debounce: delay execution cho đến khi ngừng trigger
 * - throttle: limit execution trong khoảng thời gian
 * - rafThrottle: throttle dùng requestAnimationFrame
 */

/**
 * Debounce - wait for user to stop triggering before executing
 * Useful for: search input, window resize, autosave
 * @param {Function} fn - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(fn, delay) {
  let timeoutId = null;

  return function debounced(...args) {
    // Clear previous timeout
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    // Set new timeout
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
      timeoutId = null;
    }, delay);
  };
}

/**
 * Throttle - limit execution frequency
 * Useful for: scroll, mousemove, window resize
 * @param {Function} fn - Function to throttle
 * @param {number} limit - Minimum time between executions (milliseconds)
 * @returns {Function} Throttled function
 */
function throttle(fn, limit) {
  let inThrottle = false;
  let lastRun = 0;

  return function throttled(...args) {
    const now = Date.now();

    if (now - lastRun >= limit) {
      fn.apply(this, args);
      lastRun = now;
    }
  };
}

/**
 * Throttle using requestAnimationFrame
 * Useful for: animation, smooth rendering
 * @param {Function} fn - Function to throttle
 * @returns {Function} RAF-throttled function
 */
function rafThrottle(fn) {
  let rafId = null;
  let isScheduled = false;

  return function throttled(...args) {
    if (!isScheduled) {
      isScheduled = true;
      rafId = requestAnimationFrame(() => {
        fn.apply(this, args);
        isScheduled = false;
      });
    }
  };
}

/**
 * Throttle with leading and trailing options
 * @param {Function} fn
 * @param {number} limit
 * @param {Object} options - {leading: bool, trailing: bool}
 * @returns {Function}
 */
function throttleAdvanced(fn, limit, options = {}) {
  const { leading = true, trailing = true } = options;
  let inThrottle = false;
  let lastRun = 0;
  let lastArgs = null;
  let lastThis = null;
  let timeoutId = null;

  const execute = () => {
    fn.apply(lastThis, lastArgs);
    lastRun = Date.now();
    inThrottle = false;
  };

  return function throttled(...args) {
    const now = Date.now();
    lastArgs = args;
    lastThis = this;

    if (!lastRun && !leading) {
      lastRun = now;
    }

    if (now - lastRun >= limit) {
      if (inThrottle && timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      execute();
      inThrottle = false;
    } else if (!inThrottle && trailing) {
      inThrottle = true;
      timeoutId = setTimeout(execute, limit - (now - lastRun));
    }
  };
}

/**
 * Debounce with cancel method
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function} Debounced function with cancel
 */
function debounceWithCancel(fn, delay) {
  let timeoutId = null;

  const debounced = function (...args) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
      timeoutId = null;
    }, delay);
  };

  debounced.cancel = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return debounced;
}

module.exports = {
  debounce,
  throttle,
  rafThrottle,
  throttleAdvanced,
  debounceWithCancel
};
