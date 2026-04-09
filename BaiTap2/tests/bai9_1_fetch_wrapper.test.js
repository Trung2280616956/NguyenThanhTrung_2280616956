/**
 * Tests cho bai9_1_fetch_wrapper
 */

const { HttpClient, HttpError } = require('../src/bai9_1_fetch_wrapper');

describe('Bài 9.1: Fetch Wrapper - HttpClient', () => {
  let client;
  beforeEach(() => {
    client = new HttpClient('https://api.example.com');
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
    delete global.fetch;
  });

  test('Nên GET và parse JSON thành object', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      headers: { get: () => 'application/json' },
      json: async () => ({ success: true })
    });

    const res = await client.get('/test');
    expect(res).toEqual({ success: true });
    expect(global.fetch).toHaveBeenCalledWith('https://api.example.com/test', expect.any(Object));
  });

  test('Nên POST gửi JSON và nhận JSON', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      status: 201,
      headers: { get: () => 'application/json' },
      json: async () => ({ id: 1 })
    });

    const payload = { name: 'Alice' };
    const res = await client.post('/users', payload);
    expect(res).toEqual({ id: 1 });
    expect(global.fetch).toHaveBeenCalledWith('https://api.example.com/users', expect.objectContaining({ method: 'POST' }));
  });

  test('Nên ném HttpError khi status không ok', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      headers: { get: () => 'application/json' },
      json: async () => ({ error: 'Server' })
    });

    await expect(client.get('/err')).rejects.toThrow(HttpError);
  });

  test('Nên gọi request interceptor trước fetch', async () => {
    const interceptor = jest.fn(async (cfg) => ({ ...cfg, headers: { Authorization: 'token' } }));
    client.addRequestInterceptor(interceptor);

    global.fetch.mockResolvedValueOnce({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({}) });

    await client.get('/int');
    expect(interceptor).toHaveBeenCalled();
  });

  test('Nên gọi response interceptor sau fetch', async () => {
    const respInterceptor = jest.fn(async (res) => res);
    client.addResponseInterceptor(respInterceptor);

    global.fetch.mockResolvedValueOnce({ ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({}) });

    await client.get('/rint');
    expect(respInterceptor).toHaveBeenCalled();
  });
});
