import express from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const router = express.Router();

// Order schema
const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  customerEmail: String,
  customerName: String,
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  items: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  subtotal: { type: Number, required: true, default: 0 },
  tax: { type: Number, default: 0 },
  shipping: { type: Number, default: 0 },
  total: { type: Number, required: true },
  shippingAddress: {
    fullName: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    phone: String
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  paymentMethod: String,
  notes: String,
}, { timestamps: true });

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

// Middleware to extract user from token
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    req.user = null;
    return next();
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    req.user = null;
    next();
  }
};

// Generate order number
function generateOrderNumber() {
  return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Get all orders for authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    console.log('GET /orders - User:', req.user);
    
    if (!req.user) {
      console.log('No user found in request');
      return res.json([]);
    }
    
    // Get user details to match orders
    const { default: Customer } = await import('../models/User.mjs');
    const user = await Customer.findById(req.user.userId || req.user.id);
    
    if (!user) {
      console.log('User not found in database');
      return res.json([]);
    }
    
    console.log('User email:', user.email);
    
    // Find orders by customerId or customerEmail
    const userId = req.user.userId || req.user.id;
    const orders = await Order.find({
      $or: [
        { customerId: userId },
        { customerEmail: user.email }
      ]
    }).sort({ createdAt: -1 });
    
    console.log('Found orders:', orders.length);
    
    res.json(orders);
  } catch (error) {
    console.error('Error in GET /orders:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get single order
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Check if order belongs to user
    if (req.user && order.customerId && order.customerId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new order
router.post('/', authenticateToken, async (req, res) => {
  try {
    const orderData = {
      ...req.body,
      orderNumber: generateOrderNumber(),
      customerId: req.user?.id || null
    };
    
    // Create the order
    const order = await Order.create(orderData);
    
    // Deduct inventory for each item
    const { default: Product } = await import('../models/Product.mjs');
    for (const item of orderData.items) {
      if (item.productId) {
        await Product.findByIdAndUpdate(
          item.productId,
          { $inc: { inventoryCount: -item.quantity } },
          { new: true }
        );
      }
    }
    
    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update order (mainly for status updates)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Check if order belongs to user (or allow admin)
    if (req.user && order.customerId && order.customerId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    // If status is being changed to 'cancelled', restore inventory
    if (req.body.status === 'cancelled' && order.status !== 'cancelled') {
      const { default: Product } = await import('../models/Product.mjs');
      for (const item of order.items) {
        if (item.productId) {
          await Product.findByIdAndUpdate(
            item.productId,
            { $inc: { inventoryCount: item.quantity } },
            { new: true }
          );
        }
      }
    }
    
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    
    res.json(updatedOrder);
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
