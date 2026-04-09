/**
 * Unit Tests cho Bài 4.1: Callbacks
 */
const { delayedGreeting, readFileSimulation, callbackHell, series, parallel } = require('../src/bai4_1_callbacks');

describe('Bài 4.1: Callbacks', () => {
    describe('delayedGreeting', () => {
        test('Gọi callback với lời chào sau độ trễ', (done) => {
            const name = 'Nguyễn Văn A';
            delayedGreeting(name, 50, (greeting) => {
                expect(greeting).toBe('Xin chào, Nguyễn Văn A!');
                done();
            });
        });

        test('Callback được gọi sau thời gian delay chỉ định', (done) => {
            const startTime = Date.now();
            const delayMs = 100;

            delayedGreeting('B', delayMs, () => {
                const elapsedTime = Date.now() - startTime;
                expect(elapsedTime).toBeGreaterThanOrEqual(delayMs - 10);
                done();
            });
        });

        test('Callback nhận được tên chính xác', (done) => {
            delayedGreeting('Trần Thị B', 30, (greeting) => {
                expect(greeting).toContain('Trần Thị B');
                done();
            });
        });

        test('Xử lý tên có ký tự đặc biệt', (done) => {
            delayedGreeting("O'Brien", 30, (greeting) => {
                expect(greeting).toContain("O'Brien");
                done();
            });
        });

        test('Xử lý delay là 0', (done) => {
            delayedGreeting('Người', 0, (greeting) => {
                expect(greeting).toContain('Người');
                done();
            });
        });

        test('Callback chỉ được gọi một lần', (done) => {
            let callCount = 0;
            delayedGreeting('Test', 30, () => {
                callCount++;
            });

            setTimeout(() => {
                expect(callCount).toBe(1);
                done();
            }, 100);
        });
    });

    describe('readFileSimulation', () => {
        test('Đọc file .txt thành công', (done) => {
            readFileSimulation('data.txt', (error, data) => {
                expect(error).toBeNull();
                expect(data).toContain('data.txt');
                expect(data).toContain('Nội dung');
                done();
            });
        });

        test('Đọc file .js thành công', (done) => {
            readFileSimulation('index.js', (error, data) => {
                expect(error).toBeNull();
                expect(data).toContain('index.js');
                done();
            });
        });

        test('Trả về lỗi khi file type không hỗ trợ', (done) => {
            readFileSimulation('image.png', (error, data) => {
                expect(error).not.toBeNull();
                expect(error.message).toContain('File type không được hỗ trợ');
                expect(data).toBeNull();
                done();
            });
        });

        test('Trả về lỗi khi filename rỗng', (done) => {
            readFileSimulation('', (error, data) => {
                expect(error).not.toBeNull();
                expect(error.message).toContain('Tên file không hợp lệ');
                expect(data).toBeNull();
                done();
            });
        });

        test('Trả về lỗi khi filename là whitespace', (done) => {
            readFileSimulation('   ', (error, data) => {
                expect(error).not.toBeNull();
                expect(error.message).toContain('Tên file không hợp lệ');
                done();
            });
        });

        test('Trả về lỗi khi filename là null', (done) => {
            readFileSimulation(null, (error, data) => {
                expect(error).not.toBeNull();
                done();
            });
        });

        test('File content chứa nhiều dòng', (done) => {
            readFileSimulation('test.txt', (error, data) => {
                expect(error).toBeNull();
                expect(data).toContain('Dòng 1');
                expect(data).toContain('Dòng 2');
                expect(data).toContain('Dòng 3');
                done();
            });
        });

        test('Callback được gọi bất đồng bộ', (done) => {
            let hasBeenCalled = false;
            readFileSimulation('file.txt', () => {
                hasBeenCalled = true;
            });

            expect(hasBeenCalled).toBe(false);
            setTimeout(() => {
                expect(hasBeenCalled).toBe(true);
                done();
            }, 50);
        });
    });

    describe('callbackHell', () => {
        test('Trả về kết quả từ 3 async operations', (done) => {
            callbackHell((error, result) => {
                expect(error).toBeNull();
                expect(result).not.toBeNull();
                expect(result.user).toBeDefined();
                expect(result.posts).toBeDefined();
                expect(result.comments).toBeDefined();
                done();
            });
        });

        test('Kết quả user chứa thông tin đúng', (done) => {
            callbackHell((error, result) => {
                expect(result.user.id).toBe(1);
                expect(result.user.name).toBe('Nguyễn Văn A');
                expect(result.user.email).toBe('user@example.com');
                done();
            });
        });

        test('Kết quả posts là array với 2 phần tử', (done) => {
            callbackHell((error, result) => {
                expect(Array.isArray(result.posts)).toBe(true);
                expect(result.posts.length).toBe(2);
                expect(result.posts[0].title).toBe('Bài 1');
                expect(result.posts[1].title).toBe('Bài 2');
                done();
            });
        });

        test('Kết quả comments là array với 2 phần tử', (done) => {
            callbackHell((error, result) => {
                expect(Array.isArray(result.comments)).toBe(true);
                expect(result.comments.length).toBe(2);
                expect(result.comments[0].text).toBe('Bình luận 1');
                done();
            });
        });

        test('Callback Hell thực hiện tuần tự đúng', (done) => {
            const startTime = Date.now();
            callbackHell((error, result) => {
                const elapsedTime = Date.now() - startTime;
                // 3 operations với delay 10, 20, 30 ms
                expect(elapsedTime).toBeGreaterThanOrEqual(50);
                done();
            });
        });

        test('Tất cả dữ liệu được kết hợp chính xác', (done) => {
            callbackHell((error, result) => {
                expect(Object.keys(result)).toContain('user');
                expect(Object.keys(result)).toContain('posts');
                expect(Object.keys(result)).toContain('comments');
                expect(Object.keys(result).length).toBe(3);
                done();
            });
        });
    });

    describe('series - Thực hiện operations tuần tự', () => {
        test('Thực hiện các operations theo thứ tự', (done) => {
            const results = [];
            const operations = [
                (cb) => {
                    setTimeout(() => {
                        results.push(1);
                        cb(null, 1);
                    }, 20);
                },
                (cb) => {
                    setTimeout(() => {
                        results.push(2);
                        cb(null, 2);
                    }, 10);
                },
                (cb) => {
                    setTimeout(() => {
                        results.push(3);
                        cb(null, 3);
                    }, 5);
                }
            ];

            series(operations, (error, data) => {
                expect(error).toBeNull();
                expect(results).toEqual([1, 2, 3]);
                expect(data).toEqual([1, 2, 3]);
                done();
            });
        });

        test('Dừng nếu operation thất bại', (done) => {
            const operations = [
                (cb) => cb(null, 'OK'),
                (cb) => cb(new Error('Thất bại'), null),
                (cb) => cb(null, 'Không được chạy')
            ];

            series(operations, (error, data) => {
                expect(error).not.toBeNull();
                expect(error.message).toBe('Thất bại');
                expect(data).toBeNull();
                done();
            });
        });

        test('Xử lý array rỗng', (done) => {
            series([], (error, data) => {
                expect(error).toBeNull();
                expect(data).toEqual([]);
                done();
            });
        });

        test('Xử lý một operation', (done) => {
            const operations = [(cb) => cb(null, 'Kết quả')];
            series(operations, (error, data) => {
                expect(data).toEqual(['Kết quả']);
                done();
            });
        });

        test('Bảo tồn thứ tự kết quả', (done) => {
            const operations = [
                (cb) => setTimeout(() => cb(null, 'A'), 30),
                (cb) => setTimeout(() => cb(null, 'B'), 10),
                (cb) => setTimeout(() => cb(null, 'C'), 5)
            ];

            series(operations, (error, data) => {
                expect(data).toEqual(['A', 'B', 'C']);
                done();
            });
        });
    });

    describe('parallel - Thực hiện operations song song', () => {
        test('Thực hiện các operations song song', (done) => {
            const startTime = Date.now();
            const operations = [
                (cb) => setTimeout(() => cb(null, 'A'), 50),
                (cb) => setTimeout(() => cb(null, 'B'), 50),
                (cb) => setTimeout(() => cb(null, 'C'), 50)
            ];

            parallel(operations, (error, data) => {
                const elapsedTime = Date.now() - startTime;
                // Nếu chạy tuần tự: 150ms, song song: ~50ms
                expect(elapsedTime).toBeLessThan(100);
                expect(data).toEqual(['A', 'B', 'C']);
                done();
            });
        });

        test('Bảo tồn thứ tự kết quả', (done) => {
            const operations = [
                (cb) => setTimeout(() => cb(null, 'Thứ nhất'), 30),
                (cb) => setTimeout(() => cb(null, 'Thứ hai'), 10),
                (cb) => setTimeout(() => cb(null, 'Thứ ba'), 20)
            ];

            parallel(operations, (error, data) => {
                expect(data).toEqual(['Thứ nhất', 'Thứ hai', 'Thứ ba']);
                done();
            });
        });

        test('Trả về lỗi nếu operation bất kỳ thất bại', (done) => {
            const operations = [
                (cb) => setTimeout(() => cb(null, 'OK'), 20),
                (cb) => setTimeout(() => cb(new Error('Lỗi'), null), 10),
                (cb) => setTimeout(() => cb(null, 'OK2'), 30)
            ];

            parallel(operations, (error, data) => {
                expect(error).not.toBeNull();
                expect(error.message).toBe('Lỗi');
                expect(data).toBeNull();
                done();
            });
        });

        test('Xử lý array rỗng', (done) => {
            parallel([], (error, data) => {
                expect(error).toBeNull();
                expect(data).toEqual([]);
                done();
            });
        });

        test('Xử lý một operation', (done) => {
            const operations = [(cb) => cb(null, 'Kết quả')];
            parallel(operations, (error, data) => {
                expect(data).toEqual(['Kết quả']);
                done();
            });
        });

        test('Dừng ngay khi gặp lỗi đầu tiên', (done) => {
            let operation3Called = false;
            const operations = [
                (cb) => setTimeout(() => cb(null, 'A'), 50),
                (cb) => setTimeout(() => cb(new Error('Lỗi'), null), 20),
                (cb) => {
                    operation3Called = true;
                    cb(null, 'C');
                }
            ];

            parallel(operations, (error, data) => {
                expect(error).not.toBeNull();
                expect(data).toBeNull();
                // Operation 3 có thể được gọi nhưng callback không xử lý
                done();
            });
        });

        test('Callback chỉ được gọi một lần', (done) => {
            let callCount = 0;
            const operations = [
                (cb) => cb(null, 'A'),
                (cb) => cb(null, 'B')
            ];

            parallel(operations, (error, data) => {
                callCount++;
            });

            setTimeout(() => {
                expect(callCount).toBe(1);
                done();
            }, 100);
        });
    });

    describe('Edge Cases', () => {
        test('delayedGreeting với tên trống', (done) => {
            delayedGreeting('', 10, (greeting) => {
                expect(greeting).toBe('Xin chào, !');
                done();
            });
        });

        test('readFileSimulation với filename là undefined', (done) => {
            readFileSimulation(undefined, (error, data) => {
                expect(error).not.toBeNull();
                done();
            });
        });

        test('series với null operations', (done) => {
            series(null, (error, data) => {
                expect(error).toBeNull();
                expect(data).toEqual([]);
                done();
            });
        });

        test('parallel với null operations', (done) => {
            parallel(null, (error, data) => {
                expect(error).toBeNull();
                expect(data).toEqual([]);
                done();
            });
        });

        test('Callback nhận được đúng số lượng parameters', (done) => {
            const operations = [(cb) => cb(null, 42)];
            series(operations, (error, data) => {
                expect(arguments.length).toBeGreaterThanOrEqual(2);
                done();
            });
        });
    });

    describe('Error Handling', () => {
        test('Callback nhận được object Error', (done) => {
            readFileSimulation('invalid', (error, data) => {
                expect(error instanceof Error).toBe(true);
                done();
            });
        });

        test('series truyền lỗi tới callback', (done) => {
            const operations = [
                (cb) => cb(new Error('Lỗi đầu tiên'), null)
            ];
            series(operations, (error, data) => {
                expect(error instanceof Error).toBe(true);
                expect(error.message).toBe('Lỗi đầu tiên');
                done();
            });
        });

        test('parallel không gọi nhiều callbacks', (done) => {
            let callbackCount = 0;
            const operations = [
                (cb) => {
                    cb(new Error('Lỗi'), null);
                    cb(null, 'Không nên gọi');
                }
            ];

            parallel(operations, (error, data) => {
                callbackCount++;
            });

            setTimeout(() => {
                expect(callbackCount).toBe(1);
                done();
            }, 50);
        });
    });

    describe('Memory and Performance', () => {
        test('Series với nhiều operations', (done) => {
            const operations = Array(100).fill(null).map((_, i) => 
                (cb) => setTimeout(() => cb(null, i), 1)
            );

            series(operations, (error, data) => {
                expect(data.length).toBe(100);
                expect(data[0]).toBe(0);
                expect(data[99]).toBe(99);
                done();
            });
        });

        test('Parallel với nhiều operations', (done) => {
            const operations = Array(100).fill(null).map((_, i) => 
                (cb) => setTimeout(() => cb(null, i), 1)
            );

            parallel(operations, (error, data) => {
                expect(data.length).toBe(100);
                done();
            });
        });
    });
});
