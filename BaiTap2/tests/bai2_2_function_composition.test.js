/**
 * Unit Tests cho Bài 2.2: Function Composition
 */
const { compose, pipe, curry, partial } = require('../src/bai2_2_function_composition');

describe('Bài 2.2: Function Composition', () => {
    // Helper functions để test
    const add = (a, b) => a + b;
    const multiply = (a, b) => a * b;
    const square = x => x * x;
    const double = x => x * 2;
    const increment = x => x + 1;
    const toString = x => `Kết quả: ${x}`;

    describe('Compose - Thực hiện từ phải sang trái', () => {
        test('Compose cơ bản với hai functions', () => {
            const composed = compose(square, add);
            expect(composed(2, 3)).toBe(25); // square(add(2, 3)) = square(5) = 25
        });

        test('Compose với ba functions', () => {
            const composed = compose(double, square, add);
            expect(composed(2, 3)).toBe(50); // double(square(add(2, 3))) = double(25) = 50
        });

        test('Compose với một function', () => {
            const composed = compose(square);
            expect(composed(5)).toBe(25);
        });

        test('Compose với chuyển đổi chuỗi ký tự', () => {
            const composed = compose(toString, square, add);
            expect(composed(2, 3)).toBe('Kết quả: 25');
        });

        test('Compose với nhiều functions có một tham số', () => {
            const composed = compose(increment, double, square);
            expect(composed(3)).toBe(19); // increment(double(square(3))) = increment(double(9)) = increment(18) = 19
        });
    });

    describe('Pipe - Thực hiện từ trái sang phải', () => {
        test('Pipe cơ bản với hai functions', () => {
            const piped = pipe(add, square);
            expect(piped(2, 3)).toBe(25); // square(add(2, 3)) = square(5) = 25
        });

        test('Pipe với ba functions', () => {
            const piped = pipe(add, square, double);
            expect(piped(2, 3)).toBe(50); // double(square(add(2, 3))) = double(25) = 50
        });

        test('Pipe với một function', () => {
            const piped = pipe(square);
            expect(piped(5)).toBe(25);
        });

        test('Pipe với chuyển đổi chuỗi ký tự', () => {
            const piped = pipe(add, square, toString);
            expect(piped(2, 3)).toBe('Kết quả: 25');
        });

        test('Pipe với nhiều functions có một tham số', () => {
            const piped = pipe(square, double, increment);
            expect(piped(3)).toBe(19); // increment(double(square(3))) = increment(double(9)) = increment(18) = 19
        });

        test('Pipe tương đương với compose (thứ tự ngược lại)', () => {
            const composed = compose(increment, double, square);
            const piped = pipe(square, double, increment);
            expect(piped(4)).toBe(composed(4)); // Kết quả phải giống nhau
        });
    });

    describe('Curry - Chuyển đổi tham số đơn', () => {
        test('Curry cơ bản với function hai tham số', () => {
            const curriedAdd = curry(add);
            expect(curriedAdd(2)(3)).toBe(5);
        });

        test('Curry chấp nhận tất cả tham số cùng lúc', () => {
            const curriedAdd = curry(add);
            expect(curriedAdd(2, 3)).toBe(5);
        });

        test('Curry chấp nhận tham số riêng phần', () => {
            const curriedAdd = curry(add);
            const add2 = curriedAdd(2);
            expect(add2(3)).toBe(5);
            expect(add2(5)).toBe(7);
        });

        test('Curry với function ba tham số', () => {
            const sum = (a, b, c) => a + b + c;
            const curriedSum = curry(sum);
            
            expect(curriedSum(1)(2)(3)).toBe(6);
            expect(curriedSum(1, 2)(3)).toBe(6);
            expect(curriedSum(1)(2, 3)).toBe(6);
            expect(curriedSum(1, 2, 3)).toBe(6);
        });

        test('Curry với function bốn tham số', () => {
            const sum4 = (a, b, c, d) => a + b + c + d;
            const curriedSum4 = curry(sum4);
            
            expect(curriedSum4(1)(2)(3)(4)).toBe(10);
            expect(curriedSum4(1, 2)(3, 4)).toBe(10);
        });

        test('Curry với nhân và composition', () => {
            const multiply3 = (a, b, c) => a * b * c;
            const curriedMultiply3 = curry(multiply3);
            
            const multiplyBy2 = curriedMultiply3(2);
            const multiplyBy2and3 = multiplyBy2(3);
            expect(multiplyBy2and3(4)).toBe(24); // 2 * 3 * 4
        });

        test('Curried function duy trì ngữ cảnh qua nhiều lần gọi', () => {
            const subtract = (a, b, c) => a - b - c;
            const curriedSubtract = curry(subtract);
            
            const step1 = curriedSubtract(10);
            const step2 = step1(2);
            expect(step2(3)).toBe(5); // 10 - 2 - 3
        });
    });

    describe('Partial - Cố định một số tham số', () => {
        test('Partial cơ bản với function hai tham số', () => {
            const partial_add5 = partial(add, 5);
            expect(partial_add5(3)).toBe(8);
        });

        test('Partial với function ba tham số - cố định tham số đầu tiên', () => {
            const sum = (a, b, c) => a + b + c;
            const partial_sum_with_10 = partial(sum, 10);
            expect(partial_sum_with_10(2, 3)).toBe(15); // 10 + 2 + 3
        });

        test('Partial với function ba tham số - cố định hai tham số đầu', () => {
            const sum = (a, b, c) => a + b + c;
            const partial_sum_with_10_5 = partial(sum, 10, 5);
            expect(partial_sum_with_10_5(3)).toBe(18); // 10 + 5 + 3
        });

        test('Partial với phép nhân', () => {
            const multiply3 = (a, b, c) => a * b * c;
            const partial_multiply_by_2 = partial(multiply3, 2);
            expect(partial_multiply_by_2(3, 4)).toBe(24); // 2 * 3 * 4
        });

        test('Partial với thao tác chuỗi ký tự', () => {
            const concat = (a, b, c) => `${a}${b}${c}`;
            const partial_concat = partial(concat, 'Xin chào', ' ');
            expect(partial_concat('Thế giới')).toBe('Xin chào Thế giới');
        });

        test('Partial có thể được nối chuỗi', () => {
            const sum = (a, b, c) => a + b + c;
            const partial1 = partial(sum, 10);
            const partial2 = partial(partial1, 5);
            expect(partial2(3)).toBe(18); // 10 + 5 + 3
        });

        test('Partial với tất cả tham số được cố định', () => {
            const sum = (a, b, c) => a + b + c;
            const partial_all = partial(sum, 1, 2, 3);
            expect(partial_all()).toBe(6);
        });
    });

    describe('Tích hợp - Kết hợp các functions', () => {
        test('Compose với partial', () => {
            const partial_add5 = partial(add, 5);
            const composed = compose(square, partial_add5);
            expect(composed(3)).toBe(64); // square(partial_add5(3)) = square(8) = 64
        });

        test('Pipe với curry', () => {
            const curriedMultiply = curry(multiply);
            const piped = pipe(add, curriedMultiply(2));
            expect(piped(3, 4)).toBe(14); // curriedMultiply(2)(add(3, 4)) = curriedMultiply(2)(7) = 2 * 7 = 14
        });

        test('Curry và Partial cùng nhau', () => {
            const sum3 = (a, b, c) => a + b + c;
            const curriedSum3 = curry(sum3);
            const partial_sum = partial(curriedSum3, 10);
            expect(partial_sum(5)(3)).toBe(18); // 10 + 5 + 3
        });

        test('Composition phức tạp với nhiều chuyển đổi', () => {
            const addThen = partial(add, 5);
            const squareThen = (x) => x * x;
            const doubleThen = (x) => x * 2;
            
            const result = compose(doubleThen, squareThen, addThen);
            expect(result(3)).toBe(128); // double(square(addThen(3))) = double(square(8)) = double(64) = 128
        });

        test('Pipe với nhiều partial applications', () => {
            const partial_multiply_by_2 = partial(multiply, 2);
            const partial_add_10 = partial(add, 10);
            const piped = pipe(partial_multiply_by_2, partial_add_10, square);
            expect(piped(3)).toBe(256); // square(partial_add_10(partial_multiply_by_2(3))) = square(partial_add_10(6)) = square(16) = 256
        });
    });

    describe('Trường hợp đặc biệt', () => {
        test('Compose với function trả về function', () => {
            const getAdder = (n) => (x) => x + n;
            const composed = compose(getAdder(5), add);
            // add(2, 3) = 5, then getAdder(5)(5) = 5 + 5 = 10
            expect(composed(2, 3)).toBe(10);
        });

        test('Curry với function không có tham số', () => {
            const getRandom = () => 42;
            const curriedRandom = curry(getRandom);
            expect(curriedRandom()).toBe(42);
        });

        test('Compose với số âm', () => {
            const composed = compose(square, add);
            expect(composed(-2, -3)).toBe(25); // square(add(-2, -3)) = square(-5) = 25
        });

        test('Partial với function có nhiều tham số hơn tham số được cung cấp', () => {
            const sum4 = (a, b, c, d) => a + b + c + d;
            const partial_sum = partial(sum4, 1, 2);
            expect(partial_sum(3, 4)).toBe(10);
        });
    });
});
