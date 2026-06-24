const Product = require('../models/Product');

const decodeCursor = (cursor) => {
  if (!cursor) return null;
  try {
    const decoded = Buffer.from(cursor, 'base64').toString('utf-8');
    const parsed = JSON.parse(decoded);
    if (!parsed.updatedAt || !parsed._id) {
      return null;
    }
    return { updatedAt: new Date(parsed.updatedAt), _id: parsed._id };
  } catch (err) {
    return null;
  }
};

const encodeCursor = ({ updatedAt, _id }) => {
  const payload = JSON.stringify({ updatedAt: updatedAt.toISOString(), _id });
  return Buffer.from(payload).toString('base64');
};

const buildCursorQuery = ({ category, cursor }) => {
  const baseQuery = {};
  if (category) {
    baseQuery.category = category;
  }
  if (!cursor) {
    return baseQuery;
  }

  const decoded = decodeCursor(cursor);
  if (!decoded) {
    throw new Error('Invalid cursor');
  }

  return {
    ...baseQuery,
    $or: [
      { updatedAt: { $lt: decoded.updatedAt } },
      { updatedAt: decoded.updatedAt, _id: { $lt: decoded._id } },
    ],
  };
};

const fetchProducts = async ({ category, cursor, limit }) => {
  const query = buildCursorQuery({ category, cursor });
  const sort = { updatedAt: -1, _id: -1 };

  const products = await Product.find(query)
    .sort(sort)
    .limit(limit + 1)
    .lean();

  const hasMore = products.length > limit;
  const sliced = hasMore ? products.slice(0, limit) : products;
  const nextCursor = hasMore
    ? encodeCursor({ updatedAt: sliced[limit - 1].updatedAt, _id: sliced[limit - 1]._id })
    : null;

  return {
    products: sliced,
    nextCursor,
    hasMore,
  };
};

module.exports = {
  fetchProducts,
};
