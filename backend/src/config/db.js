const mongoose = require('mongoose');
require("dotenv").config();
const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  console.log(process.env.MONGODB_URI);
  if (!uri) {
    throw new Error('MONGODB_URI is required');
  }

  try {
    await mongoose.connect(uri, {
      dbName: 'products',
      autoIndex: true,
      maxPoolSize: 20,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
