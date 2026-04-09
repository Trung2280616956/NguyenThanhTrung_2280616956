/**
 * Bài 5.1: Data Transformation
 * Thực hành xử lý và biến đổi dữ liệu từ array
 */

/**
 * Lấy tên của tất cả sản phẩm
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Array<string>} Mảng tên sản phẩm
 */
function getProductNames(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }
  return products.map(p => p.name);
}

/**
 * Lấy các sản phẩm còn hàng
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Array<Object>} Mảng sản phẩm có inStock = true
 */
function getInStockProducts(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }
  return products.filter(p => p.inStock === true);
}

/**
 * Tính tổng giá trị của tất cả sản phẩm
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {number} Tổng giá trị (price * số lượng nếu có)
 */
function getTotalValue(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }
  return products.reduce((total, p) => {
    const quantity = p.quantity || 1;
    return total + (p.price * quantity);
  }, 0);
}

/**
 * Nhóm sản phẩm theo category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Object} Object với key là category, value là array sản phẩm
 */
function groupByCategory(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }
  
  return products.reduce((groups, product) => {
    const category = product.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(product);
    return groups;
  }, {});
}

/**
 * Sắp xếp sản phẩm theo giá
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {string} order - 'asc' hoặc 'desc' (mặc định 'asc')
 * @returns {Array<Object>} Mảng sản phẩm sắp xếp
 */
function sortByPrice(products, order = 'asc') {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }
  
  if (order !== 'asc' && order !== 'desc') {
    throw new Error('order phải là "asc" hoặc "desc"');
  }

  const sorted = [...products].sort((a, b) => {
    if (order === 'asc') {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });

  return sorted;
}

/**
 * Áp dụng giảm giá cho tất cả sản phẩm
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {number} percent - Phần trăm giảm (0-100)
 * @returns {Array<Object>} Mảng sản phẩm mới với giá đã giảm
 */
function applyDiscount(products, percent) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  if (typeof percent !== 'number' || percent < 0 || percent > 100) {
    throw new Error('percent phải là số từ 0-100');
  }

  return products.map(p => ({
    ...p,
    price: Math.round(p.price * (1 - percent / 100) * 100) / 100,
    originalPrice: p.price,
    discount: percent
  }));
}

/**
 * Tìm sản phẩm đắt nhất theo category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Object} Object với key là category, value là sản phẩm đắt nhất
 */
function getMostExpensiveProductPerCategory(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const grouped = groupByCategory(products);
  const result = {};

  Object.keys(grouped).forEach(category => {
    result[category] = grouped[category].reduce((max, product) => {
      return product.price > max.price ? product : max;
    });
  });

  return result;
}

/**
 * Tìm sản phẩm rẻ nhất theo category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Object} Object với key là category, value là sản phẩm rẻ nhất
 */
function getCheapestProductPerCategory(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const grouped = groupByCategory(products);
  const result = {};

  Object.keys(grouped).forEach(category => {
    result[category] = grouped[category].reduce((min, product) => {
      return product.price < min.price ? product : min;
    });
  });

  return result;
}

/**
 * Tính thống kê cho từng category
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Object} Object chứa count, total, average cho mỗi category
 */
function calculateCategoryStats(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  const grouped = groupByCategory(products);
  const stats = {};

  Object.keys(grouped).forEach(category => {
    const items = grouped[category];
    const total = items.reduce((sum, p) => sum + p.price, 0);

    stats[category] = {
      count: items.length,
      total: Math.round(total * 100) / 100,
      average: Math.round((total / items.length) * 100) / 100,
      min: Math.min(...items.map(p => p.price)),
      max: Math.max(...items.map(p => p.price))
    };
  });

  return stats;
}

/**
 * Lọc sản phẩm theo nhiều điều kiện
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {Object} filters - Object chứa các điều kiện: {minPrice, maxPrice, category, inStock}
 * @returns {Array<Object>} Mảng sản phẩm đã lọc
 */
function filterProducts(products, filters) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  if (typeof filters !== 'object' || filters === null) {
    throw new Error('filters phải là object');
  }

  return products.filter(p => {
    if (filters.minPrice !== undefined && p.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== undefined && p.price > filters.maxPrice) {
      return false;
    }
    if (filters.category !== undefined && p.category !== filters.category) {
      return false;
    }
    if (filters.inStock !== undefined && p.inStock !== filters.inStock) {
      return false;
    }
    return true;
  });
}

/**
 * Tìm sản phẩm ngang giá (trong phạm vi tolerance)
 * @param {Array<Object>} products - Mảng sản phẩm
 * @param {number} price - Giá tham khảo
 * @param {number} tolerance - Độ chênh lệch tối đa (mặc định 10% giá)
 * @returns {Array<Object>} Mảng sản phẩm gần giá nhất
 */
function findPriceRange(products, price, tolerance = 0.1) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  if (typeof price !== 'number' || price < 0) {
    throw new Error('price phải là số không âm');
  }

  const range = price * tolerance;
  return products.filter(p => Math.abs(p.price - price) <= range);
}

/**
 * Chuyển đổi sản phẩm thành định dạng khác
 * @param {Array<Object>} products - Mảng sản phẩm
 * @returns {Array<Object>} Mảng sản phẩm với định dạng mới
 */
function transformProducts(products) {
  if (!Array.isArray(products)) {
    throw new Error('products phải là array');
  }

  return products.map(p => ({
    id: p.id,
    label: `${p.name} - $${p.price}`,
    value: p.id,
    status: p.inStock ? 'Có sẵn' : 'Hết hàng',
    category: p.category,
    type: p.price > 500 ? 'premium' : 'standard'
  }));
}

module.exports = {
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
};
