/**
 * Bài 5.2: Chaining Methods
 * Thực hành method chaining để viết queries phức tạp
 */

/**
 * Lấy sản phẩm Electronics với giá > minPrice và còn hàng
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {number} minPrice - Giá tối thiểu (mặc định 200)
 * @returns {Array<Object>} Mảng sản phẩm lọc
 */
function getExpensiveInStockElectronics(products, minPrice = 200) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  return products
    .filter(p => p.category === 'Electronics')
    .filter(p => p.inStock === true)
    .filter(p => p.price > minPrice)
    .map(p => ({ ...p }));
}

/**
 * Lấy sản phẩm rẻ nhất mỗi category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Array<Object>} Mảng sản phẩm rẻ nhất mỗi category
 */
function getCheapestProductPerCategory(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const categories = [...new Set(products.map(p => p.category))];
  
  return categories
    .map(category => {
      return products
        .filter(p => p.category === category)
        .reduce((min, p) => p.price < min.price ? p : min);
    });
}

/**
 * Tính thống kê cho từng category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Array<Object>} Mảng thống kê cho mỗi category
 */
function calculateCategoryStats(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const categories = [...new Set(products.map(p => p.category))];

  return categories.map(category => {
    const categoryProducts = products.filter(p => p.category === category);
    const prices = categoryProducts.map(p => p.price);
    const total = prices.reduce((sum, p) => sum + p, 0);

    return {
      category,
      count: categoryProducts.length,
      total: Math.round(total * 100) / 100,
      average: Math.round((total / categoryProducts.length) * 100) / 100,
      min: Math.min(...prices),
      max: Math.max(...prices),
      products: categoryProducts.map(p => ({ id: p.id, name: p.name, price: p.price }))
    };
  });
}

/**
 * Lấy sản phẩm tăng giá theo category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {number} percent - Phần trăm tăng
 * @returns {Array<Object>} Mảng sản phẩm với giá tăng
 */
function applyPriceIncreasePerCategory(products, percent = 10) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  if (typeof percent !== 'number' || percent < 0) {
    throw new Error('percent phải là số không âm');
  }

  return products
    .map(p => ({
      ...p,
      newPrice: Math.round(p.price * (1 + percent / 100) * 100) / 100,
      increase: percent
    }));
}

/**
 * Lấy sản phẩm Electronics được sắp xếp theo giá, lọc những sản phẩm trong khoảng giá
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {number} minPrice - Giá tối thiểu
 * @param {number} maxPrice - Giá tối đa
 * @returns {Array<Object>} Mảng sản phẩm sắp xếp
 */
function getFilteredAndSortedElectronics(products, minPrice, maxPrice) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  if (typeof minPrice !== 'number' || typeof maxPrice !== 'number') {
    throw new Error('minPrice và maxPrice phải là số');
  }

  if (minPrice > maxPrice) {
    throw new Error('minPrice không được lớn hơn maxPrice');
  }

  return products
    .filter(p => p.category === 'Electronics')
    .filter(p => p.price >= minPrice && p.price <= maxPrice)
    .sort((a, b) => a.price - b.price)
    .map(p => ({ ...p }));
}

/**
 * Lấy top N sản phẩm theo category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {number} n - Số sản phẩm top mỗi category
 * @param {string} sortBy - Tiêu chí sort ('price' hoặc 'name')
 * @returns {Array<Object>} Mảng top N sản phẩm
 */
function getTopProductsPerCategory(products, n = 3, sortBy = 'price') {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  if (!Number.isInteger(n) || n < 1) {
    throw new Error('n phải là số nguyên > 0');
  }

  if (sortBy !== 'price' && sortBy !== 'name') {
    throw new Error('sortBy phải là "price" hoặc "name"');
  }

  const categories = [...new Set(products.map(p => p.category))];

  return categories
    .map(category => {
      const sorted = products
        .filter(p => p.category === category)
        .sort((a, b) => {
          if (sortBy === 'price') {
            return b.price - a.price;
          }
          return a.name.localeCompare(b.name);
        })
        .slice(0, n);

      return {
        category,
        products: sorted
      };
    });
}

/**
 * Tìm sản phẩm trong khoảng giá và group theo category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {number} minPrice - Giá tối thiểu
 * @param {number} maxPrice - Giá tối đa
 * @returns {Object} Object với key là category, value là array sản phẩm
 */
function findProductsInPriceRangeByCategory(products, minPrice, maxPrice) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  if (typeof minPrice !== 'number' || typeof maxPrice !== 'number') {
    throw new Error('minPrice và maxPrice phải là số');
  }

  const filtered = products
    .filter(p => p.price >= minPrice && p.price <= maxPrice);

  const grouped = {};
  filtered.forEach(p => {
    if (!grouped[p.category]) {
      grouped[p.category] = [];
    }
    grouped[p.category].push(p);
  });

  return grouped;
}

/**
 * Tính tổng giá trị sản phẩm trong từng category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Array<Object>} Mảng với category và total value
 */
function calculateTotalValuePerCategory(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const categories = [...new Set(products.map(p => p.category))];

  return categories
    .map(category => {
      const total = products
        .filter(p => p.category === category)
        .reduce((sum, p) => sum + p.price, 0);

      return {
        category,
        totalValue: Math.round(total * 100) / 100
      };
    })
    .sort((a, b) => b.totalValue - a.totalValue);
}

/**
 * Lấy thông tin sản phẩm định dạng cho bản báo cáo
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Array<Object>} Mảng sản phẩm định dạng báo cáo
 */
function formatProductsForReport(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  return products
    .sort((a, b) => a.category.localeCompare(b.category) || a.price - b.price)
    .map((p, index) => ({
      stt: index + 1,
      tên: p.name,
      danh_mục: p.category,
      giá: `$${p.price.toFixed(2)}`,
      tồn_kho: p.inStock ? 'Có' : 'Không',
      trạng_thái: p.inStock ? '✓' : '✗'
    }));
}

/**
 * Tính discount dựa vào tổng giá trị đơn hàng
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Object} Object chứa tổng giá, discount %, giá cuối cùng
 */
function applyQuantityDiscount(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const total = products.reduce((sum, p) => {
    const quantity = p.quantity || 1;
    return sum + (p.price * quantity);
  }, 0);

  let discountPercent = 0;
  if (total >= 1000) discountPercent = 15;
  else if (total >= 500) discountPercent = 10;
  else if (total >= 200) discountPercent = 5;

  const discount = Math.round(total * discountPercent / 100 * 100) / 100;
  const finalPrice = Math.round((total - discount) * 100) / 100;

  return {
    originalTotal: Math.round(total * 100) / 100,
    discountPercent,
    discountAmount: discount,
    finalTotal: finalPrice,
    savings: `${discountPercent}% (${discount}$)`
  };
}

/**
 * Lọc và gom nhóm sản phẩm hết hàng
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Object} Object với categories của sản phẩm hết hàng
 */
function getOutOfStockProductsByCategory(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const outOfStock = products
    .filter(p => p.inStock === false);

  const grouped = {};
  outOfStock.forEach(p => {
    if (!grouped[p.category]) {
      grouped[p.category] = [];
    }
    grouped[p.category].push({
      name: p.name,
      price: p.price,
      id: p.id
    });
  });

  return grouped;
}

module.exports = {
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
};
