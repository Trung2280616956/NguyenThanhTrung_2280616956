/**
 * Unit Tests cho Bài 5.1: Data Transformation
 */

const {
  getProductNames,
  getInStockProducts,
  getTotalValue,
  groupByCategory,
  sortByPrice,
  applyDiscount,
  getMostExpensiveProductPerCategory,
  getCheapestProductPerCategory,
  calculateCategoryStats,
  filterProducts,
  findPriceRange,
  transformProducts
} = require('../src/bai5_1_data_transformation');

const mockProducts = [
  { id: 1, name: 'Laptop', price: 1000, category: 'Electronics', inStock: true },
  { id: 2, name: 'Phone', price: 500, category: 'Electronics', inStock: false },
  { id: 3, name: 'Shirt', price: 50, category: 'Clothing', inStock: true },
  { id: 4, name: 'Pants', price: 80, category: 'Clothing', inStock: true },
  { id: 5, name: 'Tablet', price: 400, category: 'Electronics', inStock: true }
];

describe('Bài 5.1: Data Transformation', () => {

  describe('getProductNames', () => {
    test('Lấy tên tất cả sản phẩm', () => {
      const names = getProductNames(mockProducts);
      expect(names).toEqual(['Laptop', 'Phone', 'Shirt', 'Pants', 'Tablet']);
    });

    test('Trả về array rỗng nếu input rỗng', () => {
      const names = getProductNames([]);
      expect(names).toEqual([]);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getProductNames(null)).toThrow('products phải là array');
      expect(() => getProductNames('string')).toThrow('products phải là array');
    });

    test('Lấy tên không làm thay đổi sản phẩm gốc', () => {
      const original = [...mockProducts];
      getProductNames(mockProducts);
      expect(mockProducts).toEqual(original);
    });
  });

  describe('getInStockProducts', () => {
    test('Lấy các sản phẩm còn hàng', () => {
      const inStock = getInStockProducts(mockProducts);
      expect(inStock.length).toBe(4);
      expect(inStock.every(p => p.inStock === true)).toBe(true);
    });

    test('Trả về array rỗng nếu không có sản phẩm còn hàng', () => {
      const allOutOfStock = mockProducts.map(p => ({ ...p, inStock: false }));
      const inStock = getInStockProducts(allOutOfStock);
      expect(inStock).toEqual([]);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getInStockProducts(null)).toThrow('products phải là array');
    });
  });

  describe('getTotalValue', () => {
    test('Tính tổng giá trị tất cả sản phẩm', () => {
      const total = getTotalValue(mockProducts);
      expect(total).toBe(2030);
    });

    test('Tính toán có quantity', () => {
      const products = [
        { name: 'A', price: 100, quantity: 2 },
        { name: 'B', price: 50, quantity: 3 }
      ];
      const total = getTotalValue(products);
      expect(total).toBe(350);
    });

    test('Trả về 0 nếu array rỗng', () => {
      const total = getTotalValue([]);
      expect(total).toBe(0);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getTotalValue({})).toThrow('products phải là array');
    });
  });

  describe('groupByCategory', () => {
    test('Nhóm sản phẩm theo category', () => {
      const grouped = groupByCategory(mockProducts);
      expect(grouped.Electronics.length).toBe(3);
      expect(grouped.Clothing.length).toBe(2);
    });

    test('Trả về object rỗng nếu array rỗng', () => {
      const grouped = groupByCategory([]);
      expect(grouped).toEqual({});
    });

    test('Xử lý category có tên đặc biệt', () => {
      const products = [
        { name: 'A', category: 'Phone & Tablet' },
        { name: 'B', category: 'Phone & Tablet' }
      ];
      const grouped = groupByCategory(products);
      expect(grouped['Phone & Tablet'].length).toBe(2);
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => groupByCategory(null)).toThrow('products phải là array');
    });
  });

  describe('sortByPrice', () => {
    test('Sắp xếp tăng dần (asc)', () => {
      const sorted = sortByPrice(mockProducts, 'asc');
      expect(sorted[0].price).toBe(50);
      expect(sorted[sorted.length - 1].price).toBe(1000);
    });

    test('Sắp xếp giảm dần (desc)', () => {
      const sorted = sortByPrice(mockProducts, 'desc');
      expect(sorted[0].price).toBe(1000);
      expect(sorted[sorted.length - 1].price).toBe(50);
    });

    test('Mặc định sắp xếp tăng dần', () => {
      const sorted = sortByPrice(mockProducts);
      expect(sorted[0].price).toBe(50);
    });

    test('Không thay đổi mảng gốc', () => {
      const original = [...mockProducts];
      sortByPrice(mockProducts, 'desc');
      expect(mockProducts).toEqual(original);
    });

    test('Throw error với order không hợp lệ', () => {
      expect(() => sortByPrice(mockProducts, 'invalid')).toThrow('order phải là "asc" hoặc "desc"');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => sortByPrice(null)).toThrow('products phải là array');
    });
  });

  describe('applyDiscount', () => {
    test('Áp dụng giảm giá 10%', () => {
      const discounted = applyDiscount(mockProducts, 10);
      expect(discounted[0].price).toBe(900);
      expect(discounted[0].originalPrice).toBe(1000);
      expect(discounted[0].discount).toBe(10);
    });

    test('Áp dụng giảm giá 50%', () => {
      const discounted = applyDiscount(mockProducts, 50);
      expect(discounted[2].price).toBe(25);
    });

    test('Giảm 0% (không giảm)', () => {
      const discounted = applyDiscount(mockProducts, 0);
      expect(discounted[0].price).toBe(1000);
    });

    test('Giảm 100% (miễn phí)', () => {
      const discounted = applyDiscount(mockProducts, 100);
      expect(discounted[0].price).toBe(0);
    });

    test('Throw error nếu percent không hợp lệ', () => {
      expect(() => applyDiscount(mockProducts, -1)).toThrow('percent phải là số từ 0-100');
      expect(() => applyDiscount(mockProducts, 101)).toThrow('percent phải là số từ 0-100');
      expect(() => applyDiscount(mockProducts, 'abc')).toThrow('percent phải là số từ 0-100');
    });

    test('Không thay đổi mảy gốc', () => {
      const original = mockProducts[0].price;
      applyDiscount(mockProducts, 10);
      expect(mockProducts[0].price).toBe(original);
    });
  });

  describe('getMostExpensiveProductPerCategory', () => {
    test('Tìm sản phẩm đắt nhất mỗi category', () => {
      const expensive = getMostExpensiveProductPerCategory(mockProducts);
      expect(expensive.Electronics.name).toBe('Laptop');
      expect(expensive.Clothing.name).toBe('Pants');
    });

    test('Xử lý category có 1 sản phẩm', () => {
      const products = [
        { name: 'A', price: 100, category: 'Single' }
      ];
      const expensive = getMostExpensiveProductPerCategory(products);
      expect(expensive.Single.name).toBe('A');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getMostExpensiveProductPerCategory(null)).toThrow('products phải là array');
    });
  });

  describe('getCheapestProductPerCategory', () => {
    test('Tìm sản phẩm rẻ nhất mỗi category', () => {
      const cheap = getCheapestProductPerCategory(mockProducts);
      expect(cheap.Electronics.name).toBe('Tablet');
      expect(cheap.Clothing.name).toBe('Shirt');
    });

    test('Xử lý category có 1 sản phẩm', () => {
      const products = [
        { name: 'A', price: 100, category: 'Single' }
      ];
      const cheap = getCheapestProductPerCategory(products);
      expect(cheap.Single.name).toBe('A');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => getCheapestProductPerCategory(null)).toThrow('products phải là array');
    });
  });

  describe('calculateCategoryStats', () => {
    test('Tính thống kê cho mỗi category', () => {
      const stats = calculateCategoryStats(mockProducts);
      expect(stats.Electronics.count).toBe(3);
      expect(stats.Electronics.total).toBe(1900);
      expect(stats.Electronics.average).toBe(633.33);
      expect(stats.Electronics.min).toBe(400);
      expect(stats.Electronics.max).toBe(1000);
    });

    test('Tính thống kê Clothing category', () => {
      const stats = calculateCategoryStats(mockProducts);
      expect(stats.Clothing.count).toBe(2);
      expect(stats.Clothing.total).toBe(130);
      expect(stats.Clothing.average).toBe(65);
    });

    test('Trả về object rỗng nếu array rỗng', () => {
      const stats = calculateCategoryStats([]);
      expect(stats).toEqual({});
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => calculateCategoryStats({})).toThrow('products phải là array');
    });
  });

  describe('filterProducts', () => {
    test('Lọc theo minPrice', () => {
      const filtered = filterProducts(mockProducts, { minPrice: 100 });
      expect(filtered.length).toBe(3);
      expect(filtered.every(p => p.price >= 100)).toBe(true);
    });

    test('Lọc theo maxPrice', () => {
      const filtered = filterProducts(mockProducts, { maxPrice: 500 });
      expect(filtered.every(p => p.price <= 500)).toBe(true);
    });

    test('Lọc theo category', () => {
      const filtered = filterProducts(mockProducts, { category: 'Electronics' });
      expect(filtered.length).toBe(3);
      expect(filtered.every(p => p.category === 'Electronics')).toBe(true);
    });

    test('Lọc theo inStock', () => {
      const filtered = filterProducts(mockProducts, { inStock: true });
      expect(filtered.length).toBe(4);
      expect(filtered.every(p => p.inStock === true)).toBe(true);
    });

    test('Lọc kết hợp nhiều điều kiện', () => {
      const filtered = filterProducts(mockProducts, { category: 'Electronics', minPrice: 100 });
      expect(filtered.every(p => p.category === 'Electronics' && p.price >= 100)).toBe(true);
    });

    test('Throw error nếu filters không phải object', () => {
      expect(() => filterProducts(mockProducts, 'string')).toThrow('filters phải là object');
    });
  });

  describe('findPriceRange', () => {
    test('Tìm sản phẩm trong phạm vi giá (±10%)', () => {
      const range = findPriceRange(mockProducts, 500, 0.1);
      expect(range.every(p => Math.abs(p.price - 500) <= 50)).toBe(true);
    });

    test('Tìm với tolerance tùy chỉnh', () => {
      const range = findPriceRange(mockProducts, 100, 0.5);
      expect(range.length).toBeGreaterThan(0);
    });

    test('Trả về array rỗng nếu không tìm thấy', () => {
      const range = findPriceRange(mockProducts, 10000, 0.1);
      expect(range).toEqual([]);
    });

    test('Throw error nếu price âm', () => {
      expect(() => findPriceRange(mockProducts, -100)).toThrow('price phải là số không âm');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => findPriceRange(null, 100)).toThrow('products phải là array');
    });
  });

  describe('transformProducts', () => {
    test('Chuyển đổi định dạng sản phẩm', () => {
      const transformed = transformProducts(mockProducts);
      expect(transformed[0]).toHaveProperty('label');
      expect(transformed[0]).toHaveProperty('value');
      expect(transformed[0]).toHaveProperty('status');
      expect(transformed[0]).toHaveProperty('type');
    });

    test('Xác định loại sản phẩm dựa vào giá', () => {
      const transformed = transformProducts(mockProducts);
      const expensive = transformed.find(p => p.value === 1);
      const cheap = transformed.find(p => p.value === 3);
      expect(expensive.type).toBe('premium');
      expect(cheap.type).toBe('standard');
    });

    test('Xác định trạng thái stock', () => {
      const transformed = transformProducts(mockProducts);
      const inStock = transformed.find(p => p.value === 1);
      const outOfStock = transformed.find(p => p.value === 2);
      expect(inStock.status).toBe('Có sẵn');
      expect(outOfStock.status).toBe('Hết hàng');
    });

    test('Throw error nếu input không phải array', () => {
      expect(() => transformProducts(null)).toThrow('products phải là array');
    });
  });

});
