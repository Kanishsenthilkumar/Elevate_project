import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.mjs';
import productRoutes from './routes/productRoutes.mjs';
import authRoutes from './routes/authRoutes.mjs';
import orderRoutes from './routes/orderRoutes.mjs';
import categoryRoutes from './routes/categoryRoutes.mjs';

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);


// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    message: '🚀 Luxe Admin Backend is running!', 
    timestamp: new Date().toISOString() 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🎯 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📦 Products API: http://localhost:${PORT}/api/products`);
});
