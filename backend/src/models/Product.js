const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['electronics', 'fashion', 'books', 'home', 'sports', 'beauty', 'grocery'],
    },
    price: { type: Number, required: true, min: 0 },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ category: 1, updatedAt: -1, _id: -1 });
productSchema.index({ updatedAt: -1, _id: -1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
