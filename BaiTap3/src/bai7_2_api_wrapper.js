const httpClient = require('./bai7_1_http_client');

/**
 * Bài 7.2: API Wrapper for JSONPlaceholder
 * @module apiWrapper
 */

const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Lấy danh sách users
 */
async function getUsers() {
  const res = await httpClient.get(`${BASE_URL}/users`);
  return res.data;
}

/**
 * Lấy user theo ID
 */
async function getUserById(id) {
  const res = await httpClient.get(`${BASE_URL}/users/${id}`);
  return res.data;
}

/**
 * Lấy bài viết của user
 */
async function getUserPosts(userId) {
  const res = await httpClient.get(`${BASE_URL}/posts`, {
    params: { userId }
  });
  return res.data;
}

/**
 * Tạo bài viết mới
 */
async function createPost(postData) {
  const res = await httpClient.post(`${BASE_URL}/posts`, postData);
  return res.data;
}

/**
 * Cập nhật bài viết
 */
async function updatePost(id, data) {
  const res = await httpClient.put(`${BASE_URL}/posts/${id}`, data);
  return res.data;
}

/**
 * Xóa bài viết
 */
async function deletePost(id) {
  // JSONPlaceholder trả về {} khi delete thành công
  const res = await httpClient.delete(`${BASE_URL}/posts/${id}`);
  return res.status === 200;
}

/**
 * Tìm kiếm bài viết (Custom logic vì API này hạn chế search)
 * Ta dùng logic: lấy tất cả posts rồi filter local (demo logic wrapper)
 */
async function searchPosts(query) {
  // JSONPlaceholder không có endpoint search full-text chuẩn
  // Ta dùng endpoint filter title nếu có, hoặc fetch all rồi filter
  // API hỗ trợ ?title_like=... (không chính thức document nhưng thường có ở json-server)
  // Ở đây ta dùng params chuẩn của nó
  const res = await httpClient.get(`${BASE_URL}/posts`);
  const allPosts = res.data;
  
  return allPosts.filter(post => 
    post.title.includes(query) || post.body.includes(query)
  );
}

module.exports = {
  getUsers,
  getUserById,
  getUserPosts,
  createPost,
  updatePost,
  deletePost,
  searchPosts
};