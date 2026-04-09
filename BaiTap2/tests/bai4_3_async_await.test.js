/**
 * Unit Tests cho Bài 4.3: Async/Await
 */
const {
    asyncFetchUser,
    sequentialFetch,
    parallelFetch,
    fetchUrl,
    handleErrors,
    withRetry,
    delay,
    fetchUserWithPosts,
    fetchUserPosts,
    fetchMultipleUsers,
    fetchMultipleUsersWithFallback
} = require('../src/bai4_3_async_await');

describe('Bài 4.3: Async/Await', () => {
    describe('asyncFetchUser', () => {
        test('Fetch user thành công', async () => {
            const user = await asyncFetchUser(1);
            expect(user).toBeDefined();
            expect(user.id).toBe(1);
            expect(user.name).toContain('Người dùng');
            expect(user.email).toContain('example.com');
        });

        test('Fetch user trả về đúng dữ liệu', async () => {
            const user = await asyncFetchUser(5);
            expect(user.id).toBe(5);
            expect(user.name).toBe('Người dùng 5');
            expect(user.email).toBe('user5@example.com');
            expect(user.age).toBeDefined();
            expect(user.city).toBeDefined();
        });

        test('Reject khi userId không hợp lệ', async () => {
            await expect(asyncFetchUser(0)).rejects.toThrow('User ID không hợp lệ');
        });

        test('Reject khi userId âm', async () => {
            await expect(asyncFetchUser(-1)).rejects.toThrow('User ID không hợp lệ');
        });

        test('Reject khi userId là null', async () => {
            await expect(asyncFetchUser(null)).rejects.toThrow('User ID không hợp lệ');
        });

        test('Reject khi userId là undefined', async () => {
            await expect(asyncFetchUser(undefined)).rejects.toThrow('User ID không hợp lệ');
        });

        test('Fetch user khác nhau trả về dữ liệu khác', async () => {
            const user1 = await asyncFetchUser(1);
            const user2 = await asyncFetchUser(2);
            expect(user1.id).not.toBe(user2.id);
            expect(user1.name).not.toBe(user2.name);
        });

        test('City được gán dựa trên userId', async () => {
            const user1 = await asyncFetchUser(1);
            const user2 = await asyncFetchUser(2);
            const user5 = await asyncFetchUser(5);
            expect(user1.city).toBeDefined();
            expect(user2.city).toBeDefined();
            expect(user5.city).toBeDefined();
        });
    });

    describe('fetchUrl', () => {
        test('Fetch URL thành công', async () => {
            const result = await fetchUrl('http://example.com');
            expect(result).toBeDefined();
            expect(result.status).toBe(200);
            expect(result.url).toBe('http://example.com');
            expect(result.data).toContain('Dữ liệu');
        });

        test('Reject khi URL rỗng', async () => {
            await expect(fetchUrl('')).rejects.toThrow('URL không hợp lệ');
        });

        test('Reject khi URL là whitespace', async () => {
            await expect(fetchUrl('   ')).rejects.toThrow('URL không hợp lệ');
        });

        test('Reject khi URL không có protocol', async () => {
            await expect(fetchUrl('example.com')).rejects.toThrow('không có protocol');
        });

        test('Reject khi URL là null', async () => {
            await expect(fetchUrl(null)).rejects.toThrow('URL không hợp lệ');
        });

        test('Chấp nhận URLs với http và https', async () => {
            const resultHttp = await fetchUrl('http://example.com');
            const resultHttps = await fetchUrl('https://example.com');
            expect(resultHttp.status).toBe(200);
            expect(resultHttps.status).toBe(200);
        });

        test('Result chứa timestamp', async () => {
            const result = await fetchUrl('http://example.com');
            expect(result.timestamp).toBeDefined();
        });
    });

    describe('sequentialFetch - Fetch tuần tự', () => {
        test('Fetch URLs theo thứ tự', async () => {
            const urls = [
                'http://api.example.com/1',
                'http://api.example.com/2',
                'http://api.example.com/3'
            ];
            const results = await sequentialFetch(urls);
            expect(results.length).toBe(3);
            expect(results[0].url).toBe(urls[0]);
            expect(results[1].url).toBe(urls[1]);
            expect(results[2].url).toBe(urls[2]);
        });

        test('Reject khi một URL không hợp lệ', async () => {
            const urls = [
                'http://api.example.com/1',
                'invalid-url',
                'http://api.example.com/3'
            ];
            await expect(sequentialFetch(urls)).rejects.toThrow();
        });

        test('Xử lý array rỗng', async () => {
            const results = await sequentialFetch([]);
            expect(results).toEqual([]);
        });

        test('Xử lý một URL', async () => {
            const urls = ['http://example.com'];
            const results = await sequentialFetch(urls);
            expect(results.length).toBe(1);
        });

        test('Dừng khi gặp lỗi đầu tiên', async () => {
            const urls = [
                'http://api.example.com/1',
                'invalid',
                'http://api.example.com/3'
            ];
            try {
                await sequentialFetch(urls);
            } catch (error) {
                expect(error.message).toContain('invalid');
            }
        });
    });

    describe('parallelFetch - Fetch song song', () => {
        test('Fetch URLs song song nhanh hơn tuần tự', async () => {
            const urls = [
                'http://api.example.com/1',
                'http://api.example.com/2',
                'http://api.example.com/3'
            ];

            const startSeq = Date.now();
            await sequentialFetch(urls);
            const seqTime = Date.now() - startSeq;

            const startPar = Date.now();
            await parallelFetch(urls);
            const parTime = Date.now() - startPar;

            expect(parTime).toBeLessThan(seqTime);
        });

        test('Fetch URLs song song trả về kết quả đúng', async () => {
            const urls = [
                'http://api.example.com/1',
                'http://api.example.com/2'
            ];
            const results = await parallelFetch(urls);
            expect(results.length).toBe(2);
            expect(results[0].url).toBe(urls[0]);
            expect(results[1].url).toBe(urls[1]);
        });

        test('Reject khi một URL không hợp lệ', async () => {
            const urls = [
                'http://api.example.com/1',
                'invalid-url'
            ];
            await expect(parallelFetch(urls)).rejects.toThrow();
        });

        test('Xử lý array rỗng', async () => {
            const results = await parallelFetch([]);
            expect(results).toEqual([]);
        });

        test('Bảo tồn thứ tự URL dù fetch song song', async () => {
            const urls = [
                'http://api1.com',
                'http://api2.com',
                'http://api3.com'
            ];
            const results = await parallelFetch(urls);
            expect(results[0].url).toBe(urls[0]);
            expect(results[1].url).toBe(urls[1]);
            expect(results[2].url).toBe(urls[2]);
        });
    });

    describe('handleErrors - Xử lý errors', () => {
        test('Trả về success khi operation thành công', async () => {
            const result = await handleErrors(async () => 'OK');
            expect(result.success).toBe(true);
            expect(result.data).toBe('OK');
            expect(result.error).toBeNull();
        });

        test('Trả về error khi operation thất bại', async () => {
            const result = await handleErrors(async () => {
                throw new Error('Lỗi test');
            });
            expect(result.success).toBe(false);
            expect(result.data).toBeNull();
            expect(result.error).toContain('Lỗi test');
        });

        test('Xử lý async operation thành công', async () => {
            const result = await handleErrors(async () => {
                return await asyncFetchUser(1);
            });
            expect(result.success).toBe(true);
            expect(result.data.id).toBe(1);
        });

        test('Xử lý async operation thất bại', async () => {
            const result = await handleErrors(async () => {
                return await asyncFetchUser(0);
            });
            expect(result.success).toBe(false);
            expect(result.error).toContain('User ID');
        });

        test('Không throw error trong handleErrors', async () => {
            expect(async () => {
                await handleErrors(async () => {
                    throw new Error('Lỗi');
                });
            }).not.toThrow();
        });
    });

    describe('withRetry - Retry logic', () => {
        test('Thành công khi operation không fail', async () => {
            const result = await withRetry(async () => 'OK', 3);
            expect(result).toBe('OK');
        });

        test('Retry khi operation fail', async () => {
            let attemptCount = 0;
            const result = await withRetry(async () => {
                attemptCount++;
                if (attemptCount < 3) {
                    throw new Error('Fail');
                }
                return 'OK';
            }, 3);

            expect(result).toBe('OK');
            expect(attemptCount).toBe(3);
        });

        test('Throw error khi vượt quá maxRetries', async () => {
            await expect(withRetry(async () => {
                throw new Error('Always fail');
            }, 2)).rejects.toThrow('Always fail');
        });

        test('Sử dụng default maxRetries là 3', async () => {
            let attemptCount = 0;
            try {
                await withRetry(async () => {
                    attemptCount++;
                    throw new Error('Fail');
                });
            } catch (error) {
                expect(attemptCount).toBe(3);
            }
        });

        test('Delay giữa các retry tăng lên', async () => {
            const times = [];
            try {
                await withRetry(async () => {
                    times.push(Date.now());
                    throw new Error('Fail');
                }, 3);
            } catch (error) {
                // Kiểm tra delay tăng
                if (times.length > 1) {
                    const delay1 = times[1] - times[0];
                    if (times.length > 2) {
                        const delay2 = times[2] - times[1];
                        expect(delay2).toBeGreaterThan(delay1);
                    }
                }
            }
        });
    });

    describe('delay - Helper function', () => {
        test('Delay trả về Promise', () => {
            const result = delay(10);
            expect(result instanceof Promise).toBe(true);
        });

        test('Delay resolve sau thời gian chỉ định', async () => {
            const start = Date.now();
            await delay(50);
            const elapsed = Date.now() - start;
            expect(elapsed).toBeGreaterThanOrEqual(40);
        });

        test('Delay với 0ms', async () => {
            const result = await delay(0);
            expect(result).toBeUndefined();
        });
    });

    describe('fetchUserWithPosts', () => {
        test('Fetch user với posts thành công', async () => {
            const result = await fetchUserWithPosts(1);
            expect(result).toBeDefined();
            expect(result.user).toBeDefined();
            expect(result.posts).toBeDefined();
            expect(result.totalPosts).toBe(3);
        });

        test('User có đúng dữ liệu', async () => {
            const result = await fetchUserWithPosts(2);
            expect(result.user.id).toBe(2);
            expect(result.user.name).toContain('Người dùng');
        });

        test('Posts là array', async () => {
            const result = await fetchUserWithPosts(1);
            expect(Array.isArray(result.posts)).toBe(true);
            expect(result.posts.length).toBe(3);
        });

        test('Posts chứa dữ liệu đúng', async () => {
            const result = await fetchUserWithPosts(1);
            expect(result.posts[0]).toHaveProperty('id');
            expect(result.posts[0]).toHaveProperty('title');
            expect(result.posts[0]).toHaveProperty('content');
        });

        test('Reject khi userId không hợp lệ', async () => {
            await expect(fetchUserWithPosts(0)).rejects.toThrow();
        });
    });

    describe('fetchUserPosts', () => {
        test('Fetch posts thành công', async () => {
            const posts = await fetchUserPosts(1);
            expect(Array.isArray(posts)).toBe(true);
            expect(posts.length).toBe(3);
        });

        test('Posts có đúng cấu trúc', async () => {
            const posts = await fetchUserPosts(5);
            posts.forEach(post => {
                expect(post).toHaveProperty('id');
                expect(post).toHaveProperty('title');
                expect(post).toHaveProperty('content');
            });
        });

        test('Reject khi userId không hợp lệ', async () => {
            await expect(fetchUserPosts(0)).rejects.toThrow('User ID không hợp lệ');
        });
    });

    describe('fetchMultipleUsers', () => {
        test('Fetch multiple users song song', async () => {
            const userIds = [1, 2, 3];
            const users = await fetchMultipleUsers(userIds);
            expect(users.length).toBe(3);
            expect(users[0].id).toBe(1);
            expect(users[1].id).toBe(2);
            expect(users[2].id).toBe(3);
        });

        test('Reject khi một user ID không hợp lệ', async () => {
            const userIds = [1, 0, 3];
            await expect(fetchMultipleUsers(userIds)).rejects.toThrow();
        });

        test('Xử lý array rỗng', async () => {
            const users = await fetchMultipleUsers([]);
            expect(users).toEqual([]);
        });

        test('Xử lý một user', async () => {
            const users = await fetchMultipleUsers([1]);
            expect(users.length).toBe(1);
            expect(users[0].id).toBe(1);
        });

        test('Bảo tồn thứ tự users', async () => {
            const userIds = [5, 2, 8, 1];
            const users = await fetchMultipleUsers(userIds);
            expect(users[0].id).toBe(5);
            expect(users[1].id).toBe(2);
            expect(users[2].id).toBe(8);
            expect(users[3].id).toBe(1);
        });
    });

    describe('fetchMultipleUsersWithFallback', () => {
        test('Trả về kết quả cho users hợp lệ', async () => {
            const userIds = [1, 2, 3];
            const results = await fetchMultipleUsersWithFallback(userIds);
            expect(results.length).toBe(3);
            expect(results[0].id).toBe(1);
        });

        test('Xử lý user ID không hợp lệ bằng error', async () => {
            const userIds = [1, 0, 3];
            const results = await fetchMultipleUsersWithFallback(userIds);
            expect(results.length).toBe(3);
            expect(results[0].id).toBe(1);
            expect(results[1].error).toBeDefined();
            expect(results[2].id).toBe(3);
        });

        test('Không throw error khi gặp user ID không hợp lệ', async () => {
            expect(async () => {
                await fetchMultipleUsersWithFallback([1, 0, 3]);
            }).not.toThrow();
        });

        test('Xử lý array rỗng', async () => {
            const results = await fetchMultipleUsersWithFallback([]);
            expect(results).toEqual([]);
        });

        test('Chứa error message cho user không hợp lệ', async () => {
            const results = await fetchMultipleUsersWithFallback([0]);
            expect(results[0].error).toContain('User ID');
        });
    });

    describe('Edge Cases và Integration', () => {
        test('Async function trả về Promise', () => {
            const result = asyncFetchUser(1);
            expect(result instanceof Promise).toBe(true);
        });

        test('Multiple async operations', async () => {
            const results = await Promise.all([
                asyncFetchUser(1),
                asyncFetchUser(2),
                asyncFetchUser(3)
            ]);
            expect(results.length).toBe(3);
        });

        test('Chain multiple async operations', async () => {
            const user = await asyncFetchUser(1);
            const posts = await fetchUserPosts(user.id);
            expect(posts.length).toBe(3);
            expect(posts[0].title).toContain(`Bài viết ${user.id}`);
        });

        test('Try-catch trong async function', async () => {
            try {
                await asyncFetchUser(0);
            } catch (error) {
                expect(error).toBeInstanceOf(Error);
            }
        });

        test('Async operation lồng nhau', async () => {
            const result = await handleErrors(async () => {
                const user = await asyncFetchUser(1);
                const posts = await fetchUserPosts(user.id);
                return { user, posts };
            });
            expect(result.success).toBe(true);
            expect(result.data.user.id).toBe(1);
            expect(result.data.posts.length).toBe(3);
        });

        test('Timeout trên long-running operation', async () => {
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Timeout')), 50)
            );
            const fetchPromise = parallelFetch(['http://example.com']);

            try {
                await Promise.race([fetchPromise, timeoutPromise]);
            } catch (error) {
                expect(error).toBeDefined();
            }
        });
    });

    describe('Performance', () => {
        test('Sequential fetch chậm hơn parallel', async () => {
            const urls = Array(5).fill(null).map((_, i) => `http://api${i}.com`);

            const seqStart = Date.now();
            await sequentialFetch(urls);
            const seqTime = Date.now() - seqStart;

            const parStart = Date.now();
            await parallelFetch(urls);
            const parTime = Date.now() - parStart;

            expect(parTime).toBeLessThan(seqTime);
        });

        test('Multiple users fetch song song nhanh', async () => {
            const start = Date.now();
            await fetchMultipleUsers([1, 2, 3, 4, 5]);
            const elapsed = Date.now() - start;
            expect(elapsed).toBeLessThan(1000);
        });
    });
});
