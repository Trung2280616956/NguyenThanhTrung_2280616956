/**
 * Bài 2.2: Function Composition
 * Các higher-order functions để compose, pipe, curry, và partial functions
 */

/**
 * Compose - thực hiện functions từ phải sang trái (right to left)
 * @param {...Function} fns - Các functions cần compose
 * @returns {Function} - Function mới thực hiện composition
 * @example
 * const add = (a, b) => a + b;
 * const square = x => x * x;
 * const composed = compose(square, add);
 * composed(2, 3); // 25 (square(add(2,3)) = square(5) = 25)
 */
function compose(...fns) {
    return function(...args) {
        let result = fns[fns.length - 1](...args);
        for (let i = fns.length - 2; i >= 0; i--) {
            result = fns[i](result);
        }
        return result;
    };
}

/**
 * Pipe - thực hiện functions từ trái sang phải (left to right)
 * @param {...Function} fns - Các functions cần pipe
 * @returns {Function} - Function mới thực hiện pipelining
 * @example
 * const add = (a, b) => a + b;
 * const square = x => x * x;
 * const piped = pipe(add, square);
 * piped(2, 3); // 25 (square(add(2,3)) = square(5) = 25)
 */
function pipe(...fns) {
    return function(...args) {
        let result = fns[0](...args);
        for (let i = 1; i < fns.length; i++) {
            result = fns[i](result);
        }
        return result;
    };
}

/**
 * Curry - chuyển đổi function nhiều tham số thành chuỗi functions một tham số
 * @param {Function} fn - Function cần curry
 * @returns {Function} - Function đã được curried
 * @example
 * const add = (a, b, c) => a + b + c;
 * const curriedAdd = curry(add);
 * curriedAdd(1)(2)(3); // 6
 * curriedAdd(1, 2)(3); // 6 (cũng hoạt động với nhiều tham số cùng lúc)
 */
function curry(fn) {
    const arity = fn.length; // số lượng tham số của function

    return function curried(...args) {
        // Nếu đã nhận đủ tham số, gọi function gốc
        if (args.length >= arity) {
            return fn(...args);
        }

        // Nếu chưa đủ, trả về function mới để tiếp tục nhận tham số
        return function(...nextArgs) {
            return curried(...args, ...nextArgs);
        };
    };
}

/**
 * Partial - tạo function mới với một số tham số đã được cố định
 * @param {Function} fn - Function gốc
 * @param {...*} args - Các tham số cố định
 * @returns {Function} - Function mới với các tham số đã cố định
 * @example
 * const add = (a, b, c) => a + b + c;
 * const add5 = partial(add, 5);
 * add5(2, 3); // 10 (5 + 2 + 3)
 * const add5and3 = partial(add, 5, 3);
 * add5and3(2); // 10 (5 + 3 + 2)
 */
function partial(fn, ...fixedArgs) {
    return function(...remainingArgs) {
        return fn(...fixedArgs, ...remainingArgs);
    };
}

module.exports = {
    compose,
    pipe,
    curry,
    partial
};
