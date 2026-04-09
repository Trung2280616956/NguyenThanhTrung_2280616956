/**
 * API Integration with JSONPlaceholder
 */
const { defaultClient } = require('./bai9_1_fetch_wrapper');

const BASE = 'https://jsonplaceholder.typicode.com';

/**
 * Lấy tất cả users
 */
async function getAllUsers() {
  return defaultClient.get(`${BASE}/users`);
}

/**
 * Lấy user theo id
 */
async function getUserById(id) {
  return defaultClient.get(`${BASE}/users/${id}`);
}

/**
 * Tạo user mới
 */
async function createUser(userData) {
  return defaultClient.post(`${BASE}/users`, userData);
}

/**
 * Cập nhật user
 */
async function updateUser(id, userData) {
  return defaultClient.put(`${BASE}/users/${id}`, userData);
}

/**
 * Xóa user
 */
async function deleteUser(id) {
  return defaultClient.delete(`${BASE}/users/${id}`);
}

/**
 * Lấy posts của user
 */
async function getUserPosts(userId) {
  return defaultClient.get(`${BASE}/posts?userId=${encodeURIComponent(userId)}`);
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserPosts
};
