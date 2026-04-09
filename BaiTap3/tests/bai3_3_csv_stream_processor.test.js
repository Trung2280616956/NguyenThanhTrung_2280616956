/**
 * Unit Tests cho Bài 3.3: CSV Stream Processor
 */
const csvOps = require('../src/bai3_3_csv_stream_processor');
const fs = require('fs');
const path = require('path');

const TEMP_DIR = path.join(__dirname, 'temp_csv_test');

describe('Bài 3.3: CSV Stream Processor', () => {
  
  beforeAll(() => {
    if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR);
  });

  afterAll(() => {
    // Cleanup
    if (fs.existsSync(TEMP_DIR)) {
      fs.rmSync(TEMP_DIR, { recursive: true, force: true });
    }
  });

  const inputFile = path.join(TEMP_DIR, 'input.csv');
  const outputFile = path.join(TEMP_DIR, 'output.csv');

  beforeEach(() => {
    // Tạo file CSV mẫu
    const content = 'name,age,role\nAlice,25,dev\nBob,30,manager\nCharlie,22,intern';
    fs.writeFileSync(inputFile, content);
  });

  test('parseCSVStream đọc đúng dữ liệu', async () => {
    const data = await csvOps.parseCSVStream(inputFile);
    expect(data).toHaveLength(3);
    expect(data[0]).toEqual({ name: 'Alice', age: '25', role: 'dev' });
  });

  test('writeCSVStream ghi đúng format', async () => {
    const data = [
      { id: '1', val: 'A' },
      { id: '2', val: 'B' }
    ];
    await csvOps.writeCSVStream(outputFile, data, ['id', 'val']);
    
    const content = fs.readFileSync(outputFile, 'utf8');
    expect(content).toContain('id,val');
    expect(content).toContain('1,A');
    expect(content).toContain('2,B');
  });

  test('filterCSV lọc dữ liệu', async () => {
    await csvOps.filterCSV(inputFile, outputFile, (item) => item.role === 'dev');
    
    const data = await csvOps.parseCSVStream(outputFile);
    expect(data).toHaveLength(1);
    expect(data[0].name).toBe('Alice');
  });

  test('aggregateCSV tính toán đúng', async () => {
    // Tạo file số liệu
    const numFile = path.join(TEMP_DIR, 'sales.csv');
    const content = 'dept,amount\nA,100\nA,200\nB,50';
    fs.writeFileSync(numFile, content);

    const result = await csvOps.aggregateCSV(numFile, 'dept', { amount: 'sum' });
    
    // Expect: [{ dept: 'A', amount_sum: 300 }, { dept: 'B', amount_sum: 50 }]
    const deptA = result.find(r => r.dept === 'A');
    expect(deptA.amount_sum).toBe(300);
  });
});