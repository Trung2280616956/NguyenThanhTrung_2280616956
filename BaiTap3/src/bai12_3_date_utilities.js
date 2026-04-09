/**
 * Bài 12.3: Date Utilities
 * @module DateUtils
 */

/**
 * Format date thành chuỗi (Basic support: YYYY, MM, DD, HH, mm, ss)
 * @param {Date} date 
 * @param {string} formatStr 
 */
function format(date, formatStr) {
  const pad = (n) => n.toString().padStart(2, '0');
  
  const map = {
    YYYY: date.getFullYear(),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds())
  };

  return formatStr.replace(/YYYY|MM|DD|HH|mm|ss/g, matched => map[matched]);
}

/**
 * Parse chuỗi thành Date (Basic YYYY-MM-DD support)
 * @param {string} dateStr 
 * @param {string} formatStr (Chỉ hỗ trợ 'YYYY-MM-DD' cơ bản để demo)
 */
function parse(dateStr, formatStr) {
  // Demo đơn giản, thực tế cần regex complex hơn
  if (formatStr === 'YYYY-MM-DD') {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date(dateStr);
}

/**
 * Thêm ngày
 * @param {Date} date 
 * @param {number} days 
 */
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Trừ ngày
 * @param {Date} date 
 * @param {number} days 
 */
function subtractDays(date, days) {
  return addDays(date, -days);
}

/**
 * Khoảng cách giữa 2 ngày (trả về số ngày)
 * @param {Date} date1 
 * @param {Date} date2 
 */
function diffInDays(date1, date2) {
  const oneDay = 24 * 60 * 60 * 1000;
  const diffTime = Math.abs(date2 - date1);
  return Math.floor(diffTime / oneDay);
}

/**
 * Kiểm tra năm nhuận
 * @param {number} year 
 */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * Lấy số tuần trong năm (ISO 8601)
 * @param {Date} date 
 */
function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

/**
 * Lấy thời điểm bắt đầu của unit (day, month, year)
 * @param {Date} date 
 * @param {string} unit 'day' | 'month' | 'year'
 */
function startOf(date, unit) {
  const d = new Date(date);
  if (unit === 'year') {
    d.setMonth(0, 1);
    d.setHours(0, 0, 0, 0);
  } else if (unit === 'month') {
    d.setDate(1);
    d.setHours(0, 0, 0, 0);
  } else if (unit === 'day') {
    d.setHours(0, 0, 0, 0);
  }
  return d;
}

/**
 * Lấy thời điểm kết thúc của unit
 * @param {Date} date 
 * @param {string} unit 
 */
function endOf(date, unit) {
  const d = new Date(date);
  if (unit === 'year') {
    d.setMonth(11, 31);
    d.setHours(23, 59, 59, 999);
  } else if (unit === 'month') {
    d.setMonth(d.getMonth() + 1, 0); // Ngày 0 của tháng sau = ngày cuối tháng này
    d.setHours(23, 59, 59, 999);
  } else if (unit === 'day') {
    d.setHours(23, 59, 59, 999);
  }
  return d;
}

module.exports = {
  format,
  parse,
  addDays,
  subtractDays,
  diffInDays,
  isLeapYear,
  getWeekNumber,
  startOf,
  endOf
};