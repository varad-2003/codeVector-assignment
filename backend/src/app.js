const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Product pagination API' });
});

app.use(errorHandler);

module.exports = app;
