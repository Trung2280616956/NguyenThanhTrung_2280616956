/**
 * Unit Tests cho Bài 12.3: Date Utilities
 */
const dateUtils = require('../src/bai12_3_date_utilities');

describe('Bài 12.3: Date Utilities (Advanced)', () => {
  
  describe('format & parse', () => {
    test('format padding số 0', () => {
      // Ngày mùng 5 tháng 4 (số đơn)
      const date = new Date(2023, 3, 5, 9, 5, 5); // Month 3 is April
      expect(dateUtils.format(date, 'DD/MM/YYYY HH:mm:ss'))
        .toBe('05/04/2023 09:05:05');
    });

    test('parse YYYY-MM-DD', () => {
      const date = dateUtils.parse('2023-12-25', 'YYYY-MM-DD');
      expect(date.getFullYear()).toBe(2023);
      expect(date.getMonth()).toBe(11); // Dec
      expect(date.getDate()).toBe(25);
    });
  });

  describe('Date arithmetic', () => {
    test('subtractDays', () => {
      const date = new Date(2023, 0, 10);
      const res = dateUtils.subtractDays(date, 5);
      expect(res.getDate()).toBe(5);
    });

    test('diffInDays qua năm mới', () => {
      const d1 = new Date(2022, 11, 31); // 31 Dec
      const d2 = new Date(2023, 0, 2);   // 2 Jan
      expect(dateUtils.diffInDays(d1, d2)).toBe(2);
    });
  });

  describe('isLeapYear', () => {
    test('xác định đúng năm nhuận/không nhuận', () => {
      expect(dateUtils.isLeapYear(2020)).toBe(true);  // Chia hết 4
      expect(dateUtils.isLeapYear(2021)).toBe(false); // Không chia hết 4
      expect(dateUtils.isLeapYear(2100)).toBe(false); // Chia hết 100 nhưng ko chia hết 400
      expect(dateUtils.isLeapYear(2000)).toBe(true);  // Chia hết 400
    });
  });

  describe('getWeekNumber', () => {
    test('tính số tuần chuẩn ISO', () => {
      const d = new Date(2023, 0, 4); // 4 Jan 2023 (Thứ 4) -> Tuần 1
      expect(dateUtils.getWeekNumber(d)).toBe(1);
    });
  });

  describe('startOf & endOf', () => {
    test('startOf year/month/day', () => {
      const date = new Date(2023, 5, 15, 12, 30, 30);
      
      const startYear = dateUtils.startOf(date, 'year');
      expect(startYear.getMonth()).toBe(0);
      expect(startYear.getDate()).toBe(1);
      
      const startDay = dateUtils.startOf(date, 'day');
      expect(startDay.getHours()).toBe(0);
      expect(startDay.getMinutes()).toBe(0);
    });

    test('endOf month xử lý đúng ngày cuối tháng', () => {
      // Tháng 2 năm nhuận 2024
      const date = new Date(2024, 1, 10); 
      const endFeb = dateUtils.endOf(date, 'month');
      
      expect(endFeb.getMonth()).toBe(1);
      expect(endFeb.getDate()).toBe(29); // 29/02/2024
      expect(endFeb.getHours()).toBe(23);
      expect(endFeb.getMilliseconds()).toBe(999);
    });

    test('endOf year', () => {
      const date = new Date(2023, 5, 15);
      const endYear = dateUtils.endOf(date, 'year');
      expect(endYear.getMonth()).toBe(11);
      expect(endYear.getDate()).toBe(31);
    });
  });
});