/**
 * Phần 11.1: Event Loop Understanding
 * - demonstrateMicrotasks: minh họa microtask queue
 * - demonstrateMacrotasks: minh họa macrotask queue
 * - orderOfExecution: dự đoán thứ tự execution
 * - preventBlockingUI: chia nhỏ heavy computation
 */

/**
 * Demonstrating Microtasks - Promise.then, MutationObserver, queueMicrotask
 * Microtasks execute before macrotasks in same event loop cycle
 * @returns {Promise<Array>} Execution order
 */
async function demonstrateMicrotasks() {
  const log = [];

  log.push('1: Start');

  Promise.resolve().then(() => {
    log.push('2: Promise.then (microtask)');
  });

  queueMicrotask(() => {
    log.push('3: queueMicrotask (microtask)');
  });

  log.push('4: End');

  // Wait for microtasks to execute
  await Promise.resolve();

  return log;
}

/**
 * Demonstrating Macrotasks - setTimeout, setInterval, setImmediate
 * Macrotasks execute after microtasks queue is empty
 * @returns {Promise<Array>} Execution order
 */
async function demonstrateMacrotasks() {
  const log = [];

  log.push('1: Start');

  // setTimeout is a macrotask
  setTimeout(() => {
    log.push('2: setTimeout (macrotask)');
  }, 0);

  // Promise.then is a microtask (executes before setTimeout)
  Promise.resolve().then(() => {
    log.push('3: Promise.then (microtask)');
  });

  log.push('4: End');

  // Wait for all microtasks and first macrotask
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(log);
    }, 10);
  });
}

/**
 * Order of Execution Demo
 * Shows complete execution order: sync, microtasks, macrotasks
 * @returns {Promise<Array>}
 */
async function orderOfExecution() {
  const log = [];

  log.push('1: Sync - Start');

  // Macrotask
  setTimeout(() => {
    log.push('5: Macrotask - setTimeout 0');

    // Microtask inside macrotask
    Promise.resolve().then(() => {
      log.push('6: Microtask - Promise inside macrotask');
    });

    queueMicrotask(() => {
      log.push('7: Microtask - queueMicrotask inside macrotask');
    });
  }, 0);

  // Microtask
  Promise.resolve()
    .then(() => {
      log.push('3: Microtask - First Promise.then');
    })
    .then(() => {
      log.push('4: Microtask - Second Promise.then');
    });

  // Another Microtask
  queueMicrotask(() => {
    log.push('2: Microtask - queueMicrotask');
  });

  log.push('1b: Sync - End');

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(log);
    }, 10);
  });
}

/**
 * Prevent Blocking UI - Break heavy computation into chunks
 * Yields control back to event loop
 * @param {Array} data - Data to process
 * @param {Function} processor - Processing function
 * @param {number} chunkSize - Items per chunk
 * @returns {Promise<Array>}
 */
async function preventBlockingUI(data, processor, chunkSize = 100) {
  const results = [];

  for (let i = 0; i < data.length; i += chunkSize) {
    const chunk = data.slice(i, i + chunkSize);

    // Process chunk
    for (const item of chunk) {
      results.push(processor(item));
    }

    // Yield to event loop - allows UI updates, other tasks
    if (i + chunkSize < data.length) {
      await new Promise((resolve) => {
        setTimeout(resolve, 0);
      });
    }
  }

  return results;
}

/**
 * Measure execution time of heavy computation
 * @param {Function} fn - Function to measure
 * @returns {Promise<{time: number, result: any}>}
 */
async function measureExecution(fn) {
  const start = performance.now();
  const result = await fn();
  const time = performance.now() - start;
  return { time, result };
}

module.exports = {
  demonstrateMicrotasks,
  demonstrateMacrotasks,
  orderOfExecution,
  preventBlockingUI,
  measureExecution
};
