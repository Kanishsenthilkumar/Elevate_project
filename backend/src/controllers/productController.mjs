import Product from '../models/Product.mjs';
import Category from '../models/Category.mjs';

// Get all products
export const getProducts = async (req, res) => {
  try {
    const { page, limit, category, categoryId, featured, minPrice, maxPrice } = req.query;
    
    const filter = { isActive: true };
    
    // Handle category filtering - support both categoryId and category name
    if (categoryId && categoryId !== 'All') {
      filter.categoryId = categoryId;
    } else if (category && category !== 'All') {
      // If category name is provided, first find the category and then filter by categoryId
      const categoryDoc = await Category.findOne({ name: category });
      if (categoryDoc) {
        filter.categoryId = categoryDoc._id;
      } else {
        // Fallback to string category field if categoryId lookup fails
        filter.category = category;
      }
    }
    
    if (featured) filter.featured = featured === 'true';
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let query = Product.find(filter).sort({ createdAt: -1 });
    
    // Only apply pagination if limit is specified
    if (limit) {
      const limitNum = Number(limit);
      const pageNum = Number(page) || 1;
      query = query.limit(limitNum).skip((pageNum - 1) * limitNum);
    }
    
    const products = await query;

    // Return products array directly for frontend compatibility
    res.json(products);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
};

// Get single product
export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    // Return product directly for consistency with getProducts
    res.json(product);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
};

// Create product
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating product',
      error: error.message
    });
  }
};

// Delete product (soft delete)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message
    });
  }
};


