/**
 * Bài 12.2: Generators
 * Implement các generator functions để tạo chuỗi giá trị theo yêu cầu
 */

/**
 * Generator function tạo ra chuỗi số từ start đến end với step
 * @generator
 * @param {number} start - Giá trị bắt đầu
 * @param {number} end - Giá trị kết thúc (inclusive)
 * @param {number} [step=1] - Bước nhảy giữa các giá trị
 * @yields {number} Giá trị tiếp theo trong chuỗi
 * @example
 * const gen = range(1, 5, 2);
 * [...gen] // [1, 3, 5]
 */
function* range(start, end, step = 1) {
  if (step <= 0) {
    throw new Error('Step phải lớn hơn 0');
  }

  let current = start;

  if (step > 0) {
    while (current <= end) {
      yield current;
      current += step;
    }
  }
}

/**
 * Generator function tạo ra chuỗi Fibonacci gồm n số
 * @generator
 * @param {number} n - Số lượng số Fibonacci cần generate
 * @yields {number} Số Fibonacci tiếp theo
 * @example
 * const fib = fibonacci(5);
 * [...fib] // [0, 1, 1, 2, 3]
 */
function* fibonacci(n) {
  if (n <= 0) return;

  let a = 0, b = 1;
  let count = 0;

  yield a;
  count++;

  while (count < n) {
    yield b;
    [a, b] = [b, a + b];
    count++;
  }
}

/**
 * Async generator function để minh họa async iteration
 * Tạo ra chuỗi giá trị với độ trễ
 * @async
 * @generator
 * @param {number} [count=3] - Số lượng giá trị cần generate
 * @param {number} [delay=100] - Độ trễ (ms) giữa các yield
 * @yields {number} Giá trị tiếp theo
 * @example
 * const asyncGen = asyncGenerator(3, 100);
 * for await (const value of asyncGen) {
 *   console.log(value); // 1, 2, 3 (mỗi cách 100ms)
 * }
 */
async function* asyncGenerator(count = 3, delay = 100) {
  for (let i = 1; i <= count; i++) {
    await new Promise(resolve => setTimeout(resolve, delay));
    yield i;
  }
}

/**
 * Generator function để paginate (phân trang) một danh sách items
 * @generator
 * @param {Array} items - Danh sách items cần phân trang
 * @param {number} pageSize - Số items trên mỗi trang
 * @yields {Array} Một trang (array) của items
 * @example
 * const pages = paginate([1, 2, 3, 4, 5], 2);
 * [...pages] // [[1, 2], [3, 4], [5]]
 */
function* paginate(items, pageSize) {
  if (pageSize <= 0) {
    throw new Error('pageSize phải lớn hơn 0');
  }

  for (let i = 0; i < items.length; i += pageSize) {
    yield items.slice(i, i + pageSize);
  }
}

/**
 * Generator function để lặp qua object entries
 * @generator
 * @param {Object} obj - Object cần iterate
 * @yields {Array} Cặp [key, value]
 * @example
 * const obj = { a: 1, b: 2 };
 * [...objectEntries(obj)] // [['a', 1], ['b', 2]]
 */
function* objectEntries(obj) {
  for (const [key, value] of Object.entries(obj)) {
    yield [key, value];
  }
}

/**
 * Generator function để repeat (lặp lại) một giá trị
 * @generator
 * @param {*} value - Giá trị cần lặp lại
 * @param {number} [times=Infinity] - Số lần lặp (mặc định vô hạn)
 * @yields {*} Giá trị được lặp lại
 * @example
 * const rep = repeat('hi', 3);
 * [...rep] // ['hi', 'hi', 'hi']
 */
function* repeat(value, times = Infinity) {
  for (let i = 0; i < times; i++) {
    yield value;
  }
}

/**
 * Generator function để filter (lọc) từ một iterable
 * @generator
 * @param {Iterable} iterable - Iterable cần lọc
 * @param {Function} predicate - Hàm kiểm tra điều kiện (return true/false)
 * @yields {*} Giá trị thỏa điều kiện
 * @example
 * function* gen() { yield 1; yield 2; yield 3; }
 * const filtered = filterGen(gen(), x => x > 1);
 * [...filtered] // [2, 3]
 */
function* filterGen(iterable, predicate) {
  for (const value of iterable) {
    if (predicate(value)) {
      yield value;
    }
  }
}

/**
 * Generator function để map (biến đổi) từ một iterable
 * @generator
 * @param {Iterable} iterable - Iterable cần biến đổi
 * @param {Function} mapper - Hàm biến đổi
 * @yields {*} Giá trị sau khi biến đổi
 * @example
 * function* gen() { yield 1; yield 2; yield 3; }
 * const mapped = mapGen(gen(), x => x * 2);
 * [...mapped] // [2, 4, 6]
 */
function* mapGen(iterable, mapper) {
  for (const value of iterable) {
    yield mapper(value);
  }
}

module.exports = {
  range,
  fibonacci,
  asyncGenerator,
  paginate,
  objectEntries,
  repeat,
  filterGen,
  mapGen
};
