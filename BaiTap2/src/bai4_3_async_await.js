/**
 * Bài 4.3: Async/Await
 * Xử lý asynchronous operations sử dụng async/await pattern
 */

/**
 * Lấy thông tin user từ userId sử dụng async/await
 * @param {number} userId - ID của user
 * @returns {Promise<Object>} - Promise chứa thông tin user
 */
async function asyncFetchUser(userId) {
    return new Promise((resolve, reject) => {
        if (!userId || userId <= 0) {
            reject(new Error('User ID không hợp lệ'));
            return;
        }

        // Mô phỏng API call
        setTimeout(() => {
            const user = {
                id: userId,
                name: `Người dùng ${userId}`,
                email: `user${userId}@example.com`,
                age: 20 + (userId % 50),
                city: ['Hà Nội', 'TP. HCM', 'Đà Nẵng', 'Hải Phòng'][userId % 4]
            };
            resolve(user);
        }, 50);
    });
}

/**
 * Fetch các URLs theo thứ tự (tuần tự)
 * @param {Array<string>} urls - Danh sách URLs
 * @returns {Promise<Array>} - Promise chứa mảng kết quả
 */
async function sequentialFetch(urls) {
    const results = [];

    for (const url of urls) {
        try {
            const result = await fetchUrl(url);
            results.push(result);
        } catch (error) {
            throw new Error(`Lỗi khi fetch ${url}: ${error.message}`);
        }
    }

    return results;
}

/**
 * Fetch các URLs song song (đồng thời)
 * @param {Array<string>} urls - Danh sách URLs
 * @returns {Promise<Array>} - Promise chứa mảng kết quả
 */
async function parallelFetch(urls) {
    try {
        const fetchPromises = urls.map(url => fetchUrl(url));
        const results = await Promise.all(fetchPromises);
        return results;
    } catch (error) {
        throw new Error(`Lỗi khi fetch URLs: ${error.message}`);
    }
}

/**
 * Mô phỏng fetch một URL
 * @param {string} url - URL cần fetch
 * @returns {Promise<Object>} - Promise chứa dữ liệu từ URL
 */
async function fetchUrl(url) {
    return new Promise((resolve, reject) => {
        if (!url || url.trim() === '') {
            reject(new Error('URL không hợp lệ'));
            return;
        }

        // Kiểm tra URL hợp lệ
        if (!url.startsWith('http')) {
            reject(new Error(`URL không có protocol: ${url}`));
            return;
        }

        // Mô phỏng API call với delay ngẫu nhiên
        const delay = Math.random() * 100 + 50;
        setTimeout(() => {
            const data = {
                url,
                status: 200,
                data: `Dữ liệu từ ${url}`,
                timestamp: new Date().toISOString()
            };
            resolve(data);
        }, delay);
    });
}

/**
 * Xử lý errors trong async/await context
 * @param {Function} operation - Async function cần xử lý
 * @returns {Promise<Object>} - Promise chứa result hoặc error
 */
async function handleErrors(operation) {
    try {
        const result = await operation();
        return {
            success: true,
            data: result,
            error: null
        };
    } catch (error) {
        return {
            success: false,
            data: null,
            error: error.message || 'Lỗi không xác định'
        };
    }
}

/**
 * Thực hiện async operation với retry logic
 * @param {Function} operation - Async function
 * @param {number} maxRetries - Số lần retry tối đa
 * @returns {Promise} - Promise kết quả
 */
async function withRetry(operation, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await operation();
        } catch (error) {
            if (attempt === maxRetries) {
                throw error;
            }
            // Delay trước retry kế tiếp
            await delay(100 * attempt);
        }
    }
}

/**
 * Helper function: delay một khoảng thời gian
 * @param {number} ms - Milliseconds
 * @returns {Promise} - Promise resolve sau delay
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Fetch user và posts của user một cách tuần tự
 * @param {number} userId - ID user
 * @returns {Promise<Object>} - Promise chứa user và posts
 */
async function fetchUserWithPosts(userId) {
    try {
        // Bước 1: Fetch user
        const user = await asyncFetchUser(userId);

        // Bước 2: Fetch posts của user
        const posts = await fetchUserPosts(userId);

        return {
            user,
            posts,
            totalPosts: posts.length
        };
    } catch (error) {
        throw new Error(`Lỗi khi fetch user và posts: ${error.message}`);
    }
}

/**
 * Mô phỏng fetch posts của user
 * @param {number} userId - ID user
 * @returns {Promise<Array>} - Promise chứa mảng posts
 */
async function fetchUserPosts(userId) {
    return new Promise((resolve, reject) => {
        if (!userId || userId <= 0) {
            reject(new Error('User ID không hợp lệ'));
            return;
        }

        setTimeout(() => {
            const posts = [
                { id: 1, title: `Bài viết ${userId}-1`, content: 'Nội dung bài viết 1' },
                { id: 2, title: `Bài viết ${userId}-2`, content: 'Nội dung bài viết 2' },
                { id: 3, title: `Bài viết ${userId}-3`, content: 'Nội dung bài viết 3' }
            ];
            resolve(posts);
        }, 50);
    });
}

/**
 * Fetch multiple users song song
 * @param {Array<number>} userIds - Mảng user IDs
 * @returns {Promise<Array>} - Promise chứa mảng users
 */
async function fetchMultipleUsers(userIds) {
    try {
        const userPromises = userIds.map(id => asyncFetchUser(id));
        const users = await Promise.all(userPromises);
        return users;
    } catch (error) {
        throw new Error(`Lỗi khi fetch multiple users: ${error.message}`);
    }
}

/**
 * Fetch multiple users với error handling
 * @param {Array<number>} userIds - Mảng user IDs
 * @returns {Promise<Array>} - Promise chứa array results
 */
async function fetchMultipleUsersWithFallback(userIds) {
    const userPromises = userIds.map(id => 
        asyncFetchUser(id).catch(error => ({
            id,
            error: error.message
        }))
    );
    return Promise.all(userPromises);
}

module.exports = {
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
};
