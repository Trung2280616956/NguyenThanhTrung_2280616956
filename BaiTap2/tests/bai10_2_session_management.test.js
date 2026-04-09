/**
 * Tests cho bai10_2_session_management
 */

const {
  SessionManager,
  createSession,
  getSession,
  updateSession,
  destroySession,
  isSessionValid,
  getToken
} = require('../src/bai10_2_session_management');

describe('Bài 10.2: Session Management', () => {
  let manager;

  beforeEach(() => {
    manager = new SessionManager();
  });

  test('Nên tạo session mới', () => {
    const session = manager.createSession({ id: 1, name: 'Alice' });
    expect(session.user).toEqual({ id: 1, name: 'Alice' });
    expect(session.token).toBeDefined();
    expect(session.expiresAt).toBeGreaterThan(Date.now());
  });

  test('Nên lấy session hiện tại', () => {
    manager.createSession({ id: 1 });
    const session = manager.getSession();
    expect(session.user).toEqual({ id: 1 });
  });

  test('Nên cập nhật session', () => {
    manager.createSession({ id: 1, name: 'Alice' });
    const updated = manager.updateSession({ role: 'admin' });
    expect(updated.role).toBe('admin');
    expect(updated.user).toEqual({ id: 1, name: 'Alice' });
  });

  test('Nên xóa session (destroySession)', () => {
    manager.createSession({ id: 1 });
    manager.destroySession();
    expect(manager.getSession()).toBeNull();
  });

  test('Nên kiểm tra session valid', () => {
    manager.createSession({ id: 1 });
    expect(manager.isSessionValid()).toBe(true);
  });

  test('Nên return false khi session không tồn tại', () => {
    expect(manager.isSessionValid()).toBe(false);
  });

  test('Nên lấy token', () => {
    const session = manager.createSession({ id: 1 });
    const token = manager.getToken();
    expect(token).toBe(session.token);
  });

  test('Nên throw error khi update session không tồn tại', () => {
    expect(() => manager.updateSession({ role: 'admin' })).toThrow('Session not found');
  });

  test('Nên set token refresh callback', () => {
    const callback = jest.fn();
    manager.onTokenRefresh(callback);
    expect(manager.tokenRefreshCallback).toBe(callback);
  });
});
