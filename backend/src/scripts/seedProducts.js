const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/db');

const categories = ['electronics', 'fashion', 'books', 'home', 'sports', 'beauty', 'grocery'];
const adjectives = ['Smart', 'Elegant', 'Portable', 'Fresh', 'Modern', 'Durable', 'Premium', 'Classic', 'Bright', 'Sleek'];
const nouns = ['Speaker', 'Shirt', 'Book', 'Lamp', 'Sneaker', 'Cream', 'Blender', 'Watch', 'Backpack', 'Camera'];

const randomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

const generateProduct = (index) => {
  const category = randomElement(categories);
  const name = `${randomElement(adjectives)} ${randomElement(nouns)} ${index}`;
  const price = Number((Math.random() * 500 + 5).toFixed(2));
  return {
    name,
    category,
    price,
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 30)),
    updatedAt: new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 30)),
  };
};

const runSeed = async () => {
  await connectDB();
  await Product.deleteMany({});

  const batchSize = 5000;
  const total = 200000;
  console.log('Seeding', total, 'products');

  for (let offset = 0; offset < total; offset += batchSize) {
    const batch = [];
    for (let i = 0; i < batchSize; i += 1) {
      batch.push(generateProduct(offset + i + 1));
    }
    await Product.insertMany(batch, { ordered: false });
    console.log(`Inserted ${Math.min(offset + batchSize, total)} / ${total}`);
  }

  console.log('Seed complete');
  mongoose.connection.close();
};

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
