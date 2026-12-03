import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';

import products from './routes/products.js';
import orders from './routes/orders.js';
import leads from './routes/leads.js';
import admin from './routes/admin.js';

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL?.split(',') || 'http://localhost:5173'
  })
);

app.use(express.json({ limit: '1mb' }));

app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'OneForAll API'
  });
});

app.use('/api/products', products);
app.use('/api/orders', orders);
app.use('/api/leads', leads);
app.use('/api/admin', admin);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  if (err.name === 'ZodError') {
    return res.status(400).json({
      message: 'Please check the submitted fields.',
      errors: err.issues.map(i => ({
        field: i.path.join('.'),
        message: i.message
      }))
    });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: err.message
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      message: 'Invalid ID format.'
    });
  }

  res.status(500).json({
    message: 'Unexpected server error.'
  });
});

const port = process.env.PORT || 5000;

try {
  await mongoose.connect(process.env.MONGODB_URI);

  console.log('MongoDB connected');

  app.listen(port, () => {
    console.log(`API running at http://localhost:${port}`);
  });
} catch (e) {
  console.error('MongoDB connection failed:', e.message);
  process.exit(1);
}