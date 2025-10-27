import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import authRoutes from './routes/auth';
import adminRoutes from './routes/admin';
import categoriesRoutes from './routes/categories';
import productsRoutes from './routes/products';
import customersRoutes from './routes/customers';
import ordersRoutes from './routes/orders';
import discountCodesRoutes from './routes/discountCodes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe-admin';

// Security middleware (simplified for development)
app.use(helmet({ contentSecurityPolicy: false }));

// Rate limiting (disabled for development)
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // limit each IP to 100 requests per windowMs
//   message: 'Too many requests from this IP, please try again later.',
// });
// app.use(limiter);

// CORS configuration
app.use(cors({
  origin: ['http://localhost:5174', 'http://localhost:5175', process.env.FRONTEND_URL || 'http://localhost:5173'],
  credentials: true,
}));

// Request timeout middleware
app.use((req, res, next) => {
  req.setTimeout(10000); // 10 second timeout
  res.setTimeout(10000);
  next();
});

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use(morgan('combined'));

// MongoDB connection status
let isMongoConnected = false;

// Set mongoose to not wait for connections
mongoose.set('bufferCommands', false);

// Enable MongoDB connection
mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 10000,
})
  .then(() => {
    console.log('✅ Connected to MongoDB');
    isMongoConnected = true;
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    console.log('⚠️  Running without MongoDB - using mock data');
    isMongoConnected = false;
  });

// Export connection status
export { isMongoConnected };

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/discount-codes', discountCodesRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      details: err.message
    });
  }
  
  if (err.code === 11000) {
    return res.status(400).json({
      error: 'Duplicate Entry',
      details: 'A record with this value already exists'
    });
  }
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;