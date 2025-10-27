import express from 'express';
import { Product } from '../models';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// In-memory storage for when MongoDB is unavailable
const mockProducts: any[] = [];

// Helper function to generate slug from name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('categoryId').sort({ createdAt: -1 });
    res.json(products);
  } catch (error: any) {
    // Use mock data on timeout or error
    console.log('Error fetching products, using mock data:', error.message);
    res.json(mockProducts);
  }
});

router.post('/', async (req, res) => {
  try {
    // Validate required fields
    if (!req.body.name || !req.body.sku || req.body.price === undefined) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        details: 'Name, SKU, and Price are required' 
      });
    }

    // Convert empty categoryId to undefined to avoid MongoDB validation error
    if (req.body.categoryId === '') {
      req.body.categoryId = undefined;
    }

    // Generate slug if not provided
    if (!req.body.slug && req.body.name) {
      req.body.slug = generateSlug(req.body.name);
    }

    // Try MongoDB first
    try {
      // Check for duplicate SKU in database
      const existingSku = await Product.findOne({ sku: req.body.sku });
      if (existingSku) {
        return res.status(400).json({ 
          error: 'Duplicate Entry',
          details: 'A product with this SKU already exists' 
        });
      }
      
      const product = new Product(req.body);
      const saved = await product.save();
      console.log('✅ Product saved to MongoDB:', saved._id);
      return res.status(201).json(saved);
    } catch (dbError: any) {
      // MongoDB error, fallback to mock
      console.log('❌ MongoDB error, using mock storage:', dbError.message);
      
      // Check for duplicate SKU in mock data
      const existingSku = mockProducts.find(p => p.sku === req.body.sku);
      if (existingSku) {
        return res.status(400).json({ 
          error: 'Duplicate Entry',
          details: 'A product with this SKU already exists' 
        });
      }
      
      // Use mock data
      const mockProduct = {
        _id: uuidv4(),
        ...req.body,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockProducts.push(mockProduct);
      res.status(201).json(mockProduct);
    }
  } catch (error: any) {
    console.error('Error creating product:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
});

router.put('/:id', async (req, res) => {
  try {
    // Convert empty categoryId to undefined and remove it from update
    if (req.body.categoryId === '') {
      delete req.body.categoryId;
    }

    // Generate slug if name is being updated and slug is not provided
    if (req.body.name && !req.body.slug) {
      const currentProduct = await Product.findById(req.params.id);
      if (currentProduct && currentProduct.name !== req.body.name) {
        let slug = generateSlug(req.body.name);
        // Ensure unique slug (excluding current product)
        let counter = 1;
        while (await Product.findOne({ slug, _id: { $ne: req.params.id } })) {
          slug = `${generateSlug(req.body.name)}-${counter}`;
          counter++;
        }
        req.body.slug = slug;
      }
    }
    
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;