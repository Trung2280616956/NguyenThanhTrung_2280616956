/**
 * Unit Tests cho Bài 4.2: Task Queue
 */
const TaskQueue = require('../src/bai4_2_task_queue');

describe('Bài 4.2: Task Queue', () => {
  let queue;

  beforeEach(() => {
    queue = new TaskQueue();
  });

  test('thêm task và emit event taskAdded', () => {
    const spy = jest.fn();
    queue.on('taskAdded', spy);   
    queue.pause();  
    queue.addTask(() => Promise.resolve(1));   
    //task vẫn nằm trong queue vì đang paused
    expect(queue.length).toBe(1); 
    expect(spy).toHaveBeenCalledWith(1); // Event vẫn bắn ra đúng
  });

  test('xử lý task thành công và emit taskCompleted', (done) => {
    const task = jest.fn().mockResolvedValue('Success');
    
    queue.on('taskCompleted', (result) => {
      expect(result).toBe('Success');
      expect(task).toHaveBeenCalled();
      done();
    });

    queue.addTask(task);
  });

  test('xử lý task thất bại và emit taskFailed', (done) => {
    const error = new Error('Fail');
    const task = jest.fn().mockRejectedValue(error);

    queue.on('taskFailed', (err) => {
      expect(err).toBe(error);
      done();
    });

    queue.addTask(task);
  });

  test('emit queueEmpty khi xử lý xong hết', (done) => {
    queue.addTask(() => Promise.resolve(1));
    queue.addTask(() => Promise.resolve(2));

    queue.on('queueEmpty', () => {
      expect(queue.length).toBe(0);
      done();
    });
  });

  test('pause và resume hoạt động đúng', async () => {
    const task1 = jest.fn().mockResolvedValue(1);
    const task2 = jest.fn().mockResolvedValue(2);

    queue.pause();
    queue.addTask(task1);
    queue.addTask(task2);

    // Chờ 1 chút để đảm bảo không có gì chạy
    await new Promise(r => setTimeout(r, 50));
    expect(task1).not.toHaveBeenCalled();

    queue.resume();
    
    // Chờ xử lý xong
    await new Promise(r => setTimeout(r, 50));
    expect(task1).toHaveBeenCalled();
    expect(task2).toHaveBeenCalled();
  });

  test('clear xóa hết task', () => {
    queue.pause(); // Pause để task không bị auto run và pop ra
    queue.addTask(() => {});
    queue.addTask(() => {});
    
    expect(queue.length).toBe(2);
    queue.clear();
    expect(queue.length).toBe(0);
  });
});