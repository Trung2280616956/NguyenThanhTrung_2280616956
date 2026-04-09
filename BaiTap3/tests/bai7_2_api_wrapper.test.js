/**
 * Unit Tests cho Bài 7.2: API Wrapper
 */
const apiWrapper = require('../src/bai7_2_api_wrapper');
const httpClient = require('../src/bai7_1_http_client');

// Mock module http client
jest.mock('../src/bai7_1_http_client');

describe('Bài 7.2: API Wrapper', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('getUsers gọi đúng endpoint', async () => {
    const mockUsers = [{ id: 1, name: 'A' }];
    httpClient.get.mockResolvedValue({ data: mockUsers });

    const users = await apiWrapper.getUsers();
    
    expect(httpClient.get).toHaveBeenCalledWith(
      expect.stringContaining('/users')
    );
    expect(users).toEqual(mockUsers);
  });

  test('getUserPosts truyền query params userId', async () => {
    httpClient.get.mockResolvedValue({ data: [] });

    await apiWrapper.getUserPosts(5);

    expect(httpClient.get).toHaveBeenCalledWith(
      expect.stringContaining('/posts'),
      { params: { userId: 5 } }
    );
  });

  test('createPost gửi POST request', async () => {
    const newPost = { title: 'New', body: 'Content' };
    httpClient.post.mockResolvedValue({ data: { id: 101, ...newPost } });

    const result = await apiWrapper.createPost(newPost);
    
    expect(httpClient.post).toHaveBeenCalledWith(
      expect.stringContaining('/posts'),
      newPost
    );
    expect(result.id).toBe(101);
  });

  test('searchPosts filter dữ liệu local', async () => {
    const allPosts = [
      { title: 'Learn JS', body: 'Good' },
      { title: 'Learn Node', body: 'Better' },
      { title: 'Python', body: 'Snake' }
    ];
    httpClient.get.mockResolvedValue({ data: allPosts });

    const results = await apiWrapper.searchPosts('Learn');
    
    expect(results).toHaveLength(2);
    expect(results[0].title).toBe('Learn JS');
  });
});