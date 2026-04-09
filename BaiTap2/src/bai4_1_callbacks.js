/**
 * Bài 4.1: Callbacks
 * Các patterns sử dụng callbacks để xử lý asynchronous operations
 */

/**
 * Gửi lời chào sau một khoảng thời gian delay
 * @param {string} name - Tên người nhận lời chào
 * @param {number} delay - Độ trễ tính bằng milliseconds
 * @param {Function} callback - Function được gọi sau delay
 */
function delayedGreeting(name, delay, callback) {
    setTimeout(() => {
        const greeting = `Xin chào, ${name}!`;
        callback(greeting);
    }, delay);
}

/**
 * Mô phỏng đọc file với callback pattern
 * @param {string} filename - Tên file cần đọc
 * @param {Function} callback - Function callback(error, data)
 */
function readFileSimulation(filename, callback) {
    // Kiểm tra filename hợp lệ
    if (!filename || filename.trim() === '') {
        setTimeout(() => {
            callback(new Error('Tên file không hợp lệ'), null);
        }, 10);
        return;
    }

    // Mô phỏng đọc file thành công
    if (filename.endsWith('.txt') || filename.endsWith('.js')) {
        setTimeout(() => {
            const fileContent = `Nội dung của file: ${filename}\nDòng 1\nDòng 2\nDòng 3`;
            callback(null, fileContent);
        }, 20);
    } else {
        // File không hỗ trợ
        setTimeout(() => {
            callback(new Error(`File type không được hỗ trợ: ${filename}`), null);
        }, 20);
    }
}

/**
 * Mô phỏng callback hell - 3 async operations liên tiếp
 * @param {Function} callback - Function callback sau khi hoàn thành tất cả 3 operations
 */
function callbackHell(callback) {
    // Operation 1: Lấy user data
    setTimeout(() => {
        const user = {
            id: 1,
            name: 'Nguyễn Văn A',
            email: 'user@example.com'
        };

        // Operation 2: Lấy posts của user
        setTimeout(() => {
            const posts = [
                { id: 1, title: 'Bài 1', content: 'Nội dung 1' },
                { id: 2, title: 'Bài 2', content: 'Nội dung 2' }
            ];

            // Operation 3: Lấy comments của bài viết đầu tiên
            setTimeout(() => {
                const comments = [
                    { id: 1, text: 'Bình luận 1' },
                    { id: 2, text: 'Bình luận 2' }
                ];

                // Combine data từ 3 operations
                const result = {
                    user,
                    posts,
                    comments
                };

                callback(null, result);
            }, 30);
        }, 20);
    }, 10);
}

/**
 * Thực hiện nhiều async operations tuần tự
 * @param {Array} operations - Array các functions async
 * @param {Function} callback - Function callback sau khi hoàn thành tất cả
 */
function series(operations, callback) {
    if (!operations || operations.length === 0) {
        callback(null, []);
        return;
    }

    const results = [];
    let currentIndex = 0;

    function executeNext() {
        if (currentIndex >= operations.length) {
            callback(null, results);
            return;
        }

        const currentOperation = operations[currentIndex];
        currentIndex++;

        currentOperation((error, data) => {
            if (error) {
                callback(error, null);
                return;
            }

            results.push(data);
            executeNext();
        });
    }

    executeNext();
}

/**
 * Thực hiện nhiều async operations song song
 * @param {Array} operations - Array các functions async
 * @param {Function} callback - Function callback sau khi hoàn thành tất cả
 */
function parallel(operations, callback) {
    if (!operations || operations.length === 0) {
        callback(null, []);
        return;
    }

    const results = new Array(operations.length);
    let completedCount = 0;
    let hasError = false;

    operations.forEach((operation, index) => {
        operation((error, data) => {
            if (hasError) return;

            if (error) {
                hasError = true;
                callback(error, null);
                return;
            }

            results[index] = data;
            completedCount++;

            if (completedCount === operations.length) {
                callback(null, results);
            }
        });
    });
}

module.exports = {
    delayedGreeting,
    readFileSimulation,
    callbackHell,
    series,
    parallel
};
