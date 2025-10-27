import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxLength: [100, 'Product name cannot exceed 100 characters']
  },
  slug: {
    type: String,
    unique: true,
    sparse: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxLength: [2000, 'Description cannot exceed 2000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },
  compareAtPrice: {
    type: Number,
    min: [0, 'Compare price cannot be negative']
  },
  category: {
    type: String,
    trim: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  sku: {
    type: String,
    required: true,
    unique: true
  },
  inventoryCount: {
    type: Number,
    default: 0,
    min: [0, 'Inventory count cannot be negative']
  },
  images: [{
    type: String
  }],
  colorVariants: [{
    colorName: {
      type: String,
      required: true
    },
    colorHex: {
      type: String,
      required: true
    },
    images: [String],
    inStock: {
      type: Boolean,
      default: true
    }
  }],
  featured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  tags: [String]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual fields for frontend compatibility
productSchema.virtual('stock').get(function() {
  return this.inventoryCount;
});

productSchema.virtual('active').get(function() {
  return this.isActive;
});

// Index for better search performance
productSchema.index({ name: 'text', description: 'text', category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ inventoryCount: 1 });
productSchema.index({ isActive: 1 });
productSchema.index({ categoryId: 1 });
productSchema.index({ createdAt: -1 });

export default mongoose.model('Product', productSchema);
