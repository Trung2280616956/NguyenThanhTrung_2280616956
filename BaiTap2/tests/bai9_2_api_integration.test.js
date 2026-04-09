/**
 * Tests cho bai9_2_api_integration
 */

const api = require('../src/bai9_2_api_integration');

describe('Bài 9.2: API Integration - JSONPlaceholder', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
    delete global.fetch;
  });

  test('Nên lấy tất cả users', async () => {
    const users = [{ id: 1, name: 'A' }];
    global.fetch.mockResolvedValueOnce({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => users });

    const res = await api.getAllUsers();
    expect(res).toEqual(users);
    expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users', expect.any(Object));
  });

  test('Nên lấy user theo id', async () => {
    const user = { id: 2, name: 'B' };
    global.fetch.mockResolvedValueOnce({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => user });

    const res = await api.getUserById(2);
    expect(res).toEqual(user);
  });

  test('Nên tạo user mới', async () => {
    const created = { id: 101, name: 'New' };
    global.fetch.mockResolvedValueOnce({ ok: true, status: 201, headers: { get: () => 'application/json' }, json: async () => created });

    const res = await api.createUser({ name: 'New' });
    expect(res).toEqual(created);
  });

  test('Nên cập nhật user', async () => {
    const updated = { id: 1, name: 'Updated' };
    global.fetch.mockResolvedValueOnce({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => updated });

    const res = await api.updateUser(1, { name: 'Updated' });
    expect(res).toEqual(updated);
  });

  test('Nên xóa user', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({}) });

    const res = await api.deleteUser(1);
    expect(res).toEqual({});
  });

  test('Nên lấy posts của user', async () => {
    const posts = [{ id: 1, userId: 1, title: 'p' }];
    global.fetch.mockResolvedValueOnce({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => posts });

    const res = await api.getUserPosts(1);
    expect(res).toEqual(posts);
    expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts?userId=1', expect.any(Object));
  });
});
