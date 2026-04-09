/**
 * Unit Tests cho Bài 5.2: Chaining Methods
 */

const {
  getExpensiveInStockElectronics,
  getCheapestProductPerCategory,
  calculateCategoryStats,
  applyPriceIncreasePerCategory,
  getFilteredAndSortedElectronics,
  getTopProductsPerCategory,
  findProductsInPriceRangeByCategory,
  calculateTotalValuePerCategory,
  formatProductsForReport,
  applyQuantityDiscount,
  getOutOfStockProductsByCategory
} = require('../src/bai5_2_chaining_methods');

const mockProducts = [
  { id: 1, name: 'Laptop', price: 1000, category: 'Electronics', inStock: true },
  { id: 2, name: 'Phone', price: 500, category: 'Electronics', inStock: false },
  { id: 3, name: 'Shirt', price: 50, category: 'Clothing', inStock: true },
  { id: 4, name: 'Pants', price: 80, category: 'Clothing', inStock: true },
  { id: 5, name: 'Tablet', price: 400, category: 'Electronics', inStock: true },
  { id: 6, name: 'Shoes', price: 120, category: 'Clothing', inStock: false }
];

describe('Bài 5.2: Chaining Methods', () => {

  describe('getExpensiveInStockElectronics', () => {
    test('Lấy Electronics còn hàng với giá > 200', () => {
      const result = getExpensiveInStockElectronics(mockProducts, 200);
      expect(result.length).toBe(2);
      expect(result.every(p => p.category === 'Electronics')).toBe(true);
      expect(result.every(p => p.inStock === true)).toBe(true);
      expect(result.every(p => p.price > 200)).toBe(true);
    });

    test('Mặc định minPrice là 200', () => {
      const result = getExpensiveInStockElectronics(mockProducts);
      expect(result.length).toBe(2);
    });

    test('Trả về array rỗng nếu không có sản phẩm phù hợp', () => {
      const result = getExpensiveInStockElectronics(mockProducts, 10000);
      expect(result).toEqual([]);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getExpensiveInStockElectronics(null)).toThrow('products phải là array');
    });

    test('Không thay đổi mảng gốc', () => {
      const original = JSON.stringify(mockProducts);
      getExpensiveInStockElectronics(mockProducts, 200);
      expect(JSON.stringify(mockProducts)).toBe(original);
    });
  });

  describe('getCheapestProductPerCategory', () => {
    test('Lấy sản phẩm rẻ nhất mỗi category', () => {
      const result = getCheapestProductPerCategory(mockProducts);
      expect(result.length).toBe(2);
      
      const electronics = result.find(p => p.category === 'Electronics');
      const clothing = result.find(p => p.category === 'Clothing');
      
      expect(electronics.name).toBe('Tablet');
      expect(clothing.name).toBe('Shirt');
    });

    test('Xử lý category có 1 sản phẩm', () => {
      const products = [{ id: 1, name: 'A', price: 100, category: 'Single', inStock: true }];
      const result = getCheapestProductPerCategory(products);
      expect(result.length).toBe(1);
      expect(result[0].name).toBe('A');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getCheapestProductPerCategory(null)).toThrow('products phải là array');
    });
  });

  describe('calculateCategoryStats', () => {
    test('Tính thống kê cho mỗi category', () => {
      const result = calculateCategoryStats(mockProducts);
      expect(result.length).toBe(2);
      
      const electronics = result.find(c => c.category === 'Electronics');
      expect(electronics.count).toBe(3);
      expect(electronics.total).toBe(1900);
    });

    test('Thống kê bao gồm products array', () => {
      const result = calculateCategoryStats(mockProducts);
      expect(result[0]).toHaveProperty('products');
      expect(Array.isArray(result[0].products)).toBe(true);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => calculateCategoryStats(null)).toThrow('products phải là array');
    });
  });

  describe('applyPriceIncreasePerCategory', () => {
    test('Tăng giá 10%', () => {
      const result = applyPriceIncreasePerCategory(mockProducts, 10);
      expect(result[0].newPrice).toBe(1100);
      expect(result[0].increase).toBe(10);
    });

    test('Tăng giá 0%', () => {
      const result = applyPriceIncreasePerCategory(mockProducts, 0);
      expect(result[0].newPrice).toBe(mockProducts[0].price);
    });

    test('Throw error nếu percent âm', () => {
      expect(() => applyPriceIncreasePerCategory(mockProducts, -5)).toThrow('percent phải là số không âm');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => applyPriceIncreasePerCategory(null)).toThrow('products phải là array');
    });
  });

  describe('getFilteredAndSortedElectronics', () => {
    test('Lọc Electronics trong khoảng giá và sort', () => {
      const result = getFilteredAndSortedElectronics(mockProducts, 300, 800);
      expect(result.every(p => p.category === 'Electronics')).toBe(true);
      expect(result.every(p => p.price >= 300 && p.price <= 800)).toBe(true);
      expect(result[0].price <= result[result.length - 1].price).toBe(true);
    });

    test('Throw error nếu minPrice > maxPrice', () => {
      expect(() => getFilteredAndSortedElectronics(mockProducts, 800, 300)).toThrow('minPrice không được lớn hơn maxPrice');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getFilteredAndSortedElectronics(null, 100, 500)).toThrow('products phải là array');
    });
  });

  describe('getTopProductsPerCategory', () => {
    test('Lấy top 3 sản phẩm mỗi category (sort by price)', () => {
      const result = getTopProductsPerCategory(mockProducts, 3, 'price');
      expect(result.length).toBe(2);
      expect(result[0].products.length).toBeLessThanOrEqual(3);
    });

    test('Sort by name', () => {
      const result = getTopProductsPerCategory(mockProducts, 2, 'name');
      expect(result[0].products.length).toBeLessThanOrEqual(2);
    });

    test('Throw error nếu sortBy không hợp lệ', () => {
      expect(() => getTopProductsPerCategory(mockProducts, 3, 'invalid')).toThrow('sortBy phải là "price" hoặc "name"');
    });

    test('Throw error nếu n < 1', () => {
      expect(() => getTopProductsPerCategory(mockProducts, 0)).toThrow('n phải là số nguyên > 0');
    });
  });

  describe('findProductsInPriceRangeByCategory', () => {
    test('Tìm sản phẩm trong khoảng giá, group by category', () => {
      const result = findProductsInPriceRangeByCategory(mockProducts, 50, 500);
      expect(Object.keys(result).length).toBe(2);
      expect(result.Clothing.length).toBe(3);
      expect(result.Electronics.length).toBe(2);
    });

    test('Trả về object rỗng nếu không có sản phẩm', () => {
      const result = findProductsInPriceRangeByCategory(mockProducts, 10000, 20000);
      expect(Object.keys(result).length).toBe(0);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => findProductsInPriceRangeByCategory(null, 100, 500)).toThrow('products phải là array');
    });
  });

  describe('calculateTotalValuePerCategory', () => {
    test('Tính tổng giá trị mỗi category, sort giảm dần', () => {
      const result = calculateTotalValuePerCategory(mockProducts);
      expect(result.length).toBe(2);
      expect(result[0].totalValue >= result[1].totalValue).toBe(true);
    });

    test('Tổng giá trị được tính chính xác', () => {
      const result = calculateTotalValuePerCategory(mockProducts);
      const electronics = result.find(c => c.category === 'Electronics');
      expect(electronics.totalValue).toBe(1900);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => calculateTotalValuePerCategory(null)).toThrow('products phải là array');
    });
  });

  describe('formatProductsForReport', () => {
    test('Format sản phẩm cho báo cáo', () => {
      const result = formatProductsForReport(mockProducts);
      expect(result.length).toBe(6);
      expect(result[0]).toHaveProperty('stt');
      expect(result[0]).toHaveProperty('tên');
      expect(result[0]).toHaveProperty('danh_mục');
      expect(result[0]).toHaveProperty('giá');
    });

    test('Sắp xếp theo category rồi giá', () => {
      const result = formatProductsForReport(mockProducts);
      expect(result[0].danh_mục).toBe('Clothing');
    });

    test('Định dạng giá là $XX.XX', () => {
      const result = formatProductsForReport(mockProducts);
      expect(result[0].giá).toMatch(/\$\d+\.\d{2}/);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => formatProductsForReport(null)).toThrow('products phải là array');
    });
  });

  describe('applyQuantityDiscount', () => {
    test('Tính discount với total >= 1000', () => {
      const products = [
        { name: 'A', price: 600, quantity: 1 },
        { name: 'B', price: 500, quantity: 1 }
      ];
      const result = applyQuantityDiscount(products);
      expect(result.discountPercent).toBe(15);
    });

    test('Tính discount với total >= 500 && < 1000', () => {
      const products = [
        { name: 'A', price: 600, quantity: 1 }
      ];
      const result = applyQuantityDiscount(products);
      expect(result.discountPercent).toBe(10);
    });

    test('Không có discount với total < 200', () => {
      const products = [
        { name: 'A', price: 100, quantity: 1 }
      ];
      const result = applyQuantityDiscount(products);
      expect(result.discountPercent).toBe(0);
    });

    test('Kết quả bao gồm savings message', () => {
      const products = [
        { name: 'A', price: 600, quantity: 1 },
        { name: 'B', price: 500, quantity: 1 }
      ];
      const result = applyQuantityDiscount(products);
      expect(result).toHaveProperty('savings');
      expect(result.savings).toMatch(/\d+%/);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => applyQuantityDiscount(null)).toThrow('products phải là array');
    });
  });

  describe('getOutOfStockProductsByCategory', () => {
    test('Lấy sản phẩm hết hàng group by category', () => {
      const result = getOutOfStockProductsByCategory(mockProducts);
      expect(result.Electronics.length).toBe(1);
      expect(result.Clothing.length).toBe(1);
    });

    test('Trả về object rỗng nếu không có hết hàng', () => {
      const allInStock = mockProducts.map(p => ({ ...p, inStock: true }));
      const result = getOutOfStockProductsByCategory(allInStock);
      expect(Object.keys(result).length).toBe(0);
    });

    test('Sản phẩm hết hàng bao gồm name, price, id', () => {
      const result = getOutOfStockProductsByCategory(mockProducts);
      expect(result.Electronics[0]).toHaveProperty('name');
      expect(result.Electronics[0]).toHaveProperty('price');
      expect(result.Electronics[0]).toHaveProperty('id');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getOutOfStockProductsByCategory(null)).toThrow('products phải là array');
    });
  });

});
