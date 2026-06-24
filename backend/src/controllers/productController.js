const productService = require('../services/productService');

const getProducts = async (req, res, next) => {
  try {
    const { category, cursor, limit } = req.query;
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);

    const { products, nextCursor, hasMore } = await productService.fetchProducts({
      category,
      cursor,
      limit: pageSize,
    });

    res.json({ products, nextCursor, hasMore });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProducts };
