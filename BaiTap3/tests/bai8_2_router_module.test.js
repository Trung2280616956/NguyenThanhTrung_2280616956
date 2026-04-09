/**
 * unit Tests cho Bài 8.2: Router Module
 */
const Router = require('../src/bai8_2_router_module');

describe('Bài 8.2: Router Module', () => {
  let router;

  beforeEach(() => {
    router = new Router();
  });

  test('match đúng static route và method', () => {
    const handler = jest.fn();
    router.get('/about', handler);

    const result = router.match('GET', '/about');
    expect(result).not.toBeNull();
    expect(result.handler).toBe(handler);
    expect(result.params).toEqual({});
  });

  test('không match nếu sai method', () => {
    router.post('/submit', () => {});
    const result = router.match('GET', '/submit');
    expect(result).toBeNull();
  });

  test('không match nếu sai path', () => {
    router.get('/home', () => {});
    const result = router.match('GET', '/about');
    expect(result).toBeNull();
  });

  test('match dynamic route và trích xuất params', () => {
    const handler = jest.fn();
    // Route có tham số :id
    router.get('/users/:id', handler);

    const result = router.match('GET', '/users/123');
    
    expect(result).not.toBeNull();
    expect(result.handler).toBe(handler);
    expect(result.params).toEqual({ id: '123' });
  });

  test('match dynamic route với nhiều params', () => {
    router.get('/posts/:postId/comments/:commentId', () => {});

    const result = router.match('GET', '/posts/55/comments/99');
    
    expect(result).not.toBeNull();
    expect(result.params).toEqual({ 
      postId: '55', 
      commentId: '99' 
    });
  });

  test('các shorthand methods hoạt động đúng', () => {
    router.post('/a', () => {});
    router.put('/b', () => {});
    router.delete('/c', () => {});

    expect(router.match('POST', '/a')).not.toBeNull();
    expect(router.match('PUT', '/b')).not.toBeNull();
    expect(router.match('DELETE', '/c')).not.toBeNull();
  });

  test('use() thêm middleware vào danh sách', () => {
    const mw = () => {};
    router.use(mw);
    expect(router.middlewares).toContain(mw);
  });
});