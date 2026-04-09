/**
 * Unit Tests cho Bài 9.2: Scheduler
 */
const Scheduler = require('../src/bai9_2_scheduler');

describe('Bài 9.2: Scheduler', () => {
  let scheduler;

  beforeEach(() => {
    scheduler = new Scheduler();
    jest.useFakeTimers();
    // Đặt giờ địa phương là 12:00:00 (Tháng 0 là tháng 1)
    jest.setSystemTime(new Date(2023, 0, 1, 12, 0, 0));
  });

  afterEach(() => {
    scheduler.stop();
    jest.useRealTimers();
  });

  test('schedule() chạy task 1 lần trong tương lai', () => {
    const task = jest.fn();
    // Schedule sau 1 giây
    scheduler.schedule(task, Date.now() + 1000);

    expect(task).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1000);
    expect(task).toHaveBeenCalledTimes(1);
    
    // Check cleanup
    expect(scheduler.getScheduledTasks()).toHaveLength(0);
  });

  test('scheduleInterval() chạy lặp lại', () => {
    const task = jest.fn();
    scheduler.scheduleInterval(task, 1000);

    jest.advanceTimersByTime(1000);
    expect(task).toHaveBeenCalledTimes(1);
    
    jest.advanceTimersByTime(1000);
    expect(task).toHaveBeenCalledTimes(2);
  });

  test('pause() và resume() hoạt động với interval', () => {
    const task = jest.fn();
    const id = scheduler.scheduleInterval(task, 1000);

    scheduler.pause(id);
    jest.advanceTimersByTime(1000);
    expect(task).not.toHaveBeenCalled(); // Paused

    scheduler.resume(id);
    jest.advanceTimersByTime(1000);
    expect(task).toHaveBeenCalledTimes(1); // Resumed
  });

  test('cancel() hủy task', () => {
    const task = jest.fn();
    const id = scheduler.scheduleInterval(task, 1000);

    scheduler.cancel(id);
    jest.advanceTimersByTime(2000);
    expect(task).not.toHaveBeenCalled();
    expect(scheduler.getScheduledTasks()).toHaveLength(0);
  });

  test('scheduleCron() chạy đúng thời điểm', () => {
    const task = jest.fn(); 
    // Cron chạy vào phút thứ 5 (12:05:00)
    // Expression: min hour day month dayOfWeek
    scheduler.scheduleCron(task, '5 12 * * *');
    jest.runOnlyPendingTimers(); 
    
    // Advance đến 12:04:00 (Giờ địa phương)
    jest.setSystemTime(new Date(2023, 0, 1, 12, 4, 0));
    scheduler._runCronChecks(); 
    expect(task).not.toHaveBeenCalled();

    //Advance đến 12:05:00 (Giờ địa phương) 
    jest.setSystemTime(new Date(2023, 0, 1, 12, 5, 0));
    scheduler._runCronChecks();
    expect(task).toHaveBeenCalledTimes(1);
  });
});