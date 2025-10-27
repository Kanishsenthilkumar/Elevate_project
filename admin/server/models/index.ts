import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

// Category Schema
export interface ICategory extends Document {
  name: string;
  slug: string;
  description: string;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<ICategory>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  imageUrl: String,
}, { timestamps: true });

// Product Schema
export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  inventoryCount: number;
  categoryId?: mongoose.Types.ObjectId;
  images: string[];
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  compareAtPrice: { type: Number, min: 0 },
  sku: { type: String, required: true, unique: true },
  inventoryCount: { type: Number, default: 0, min: 0 },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category' },
  images: [{ type: String }],
  tags: [{ type: String }],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Customer Schema
export interface ICustomer extends Document {
  email: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const customerSchema = new Schema<ICustomer>({
  email: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  phone: String,
  avatarUrl: String,
  lastLogin: Date,
}, { timestamps: true });

// Order Schema
export interface IOrder extends Document {
  orderNumber: string;
  customerId?: mongoose.Types.ObjectId;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: any[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  shippingAddress?: any;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>({
  orderNumber: { type: String, required: true, unique: true },
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  items: [{ type: Schema.Types.Mixed }],
  subtotal: { type: Number, required: true, default: 0, min: 0 },
  tax: { type: Number, default: 0, min: 0 },
  shipping: { type: Number, default: 0, min: 0 },
  total: { type: Number, required: true, min: 0 },
  shippingAddress: Schema.Types.Mixed,
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  paymentMethod: String,
  notes: String,
}, { timestamps: true });

// Admin User Schema
export interface IAdminUser extends Document {
  email: string;
  password: string;
  fullName: string;
  role: 'admin' | 'staff' | 'manager';
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(password: string): Promise<boolean>;
}

const adminUserSchema = new Schema<IAdminUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'staff', 'manager'],
    default: 'staff'
  },
  avatarUrl: String,
}, { timestamps: true });

// Hash password before saving
adminUserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Compare password method
adminUserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// Discount Code Schema
export interface IDiscountCode extends Document {
  code: string;
  type: 'percentage' | 'fixed_amount';
  value: number;
  minPurchase: number;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const discountCodeSchema = new Schema<IDiscountCode>({
  code: { type: String, required: true, unique: true },
  type: { 
    type: String, 
    enum: ['percentage', 'fixed_amount'],
    required: true
  },
  value: { type: Number, required: true, min: 0 },
  minPurchase: { type: Number, default: 0, min: 0 },
  usageLimit: { type: Number, min: 1 },
  usageCount: { type: Number, default: 0, min: 0 },
  isActive: { type: Boolean, default: true },
  expiresAt: Date,
}, { timestamps: true });

// Create indexes
productSchema.index({ categoryId: 1 });
productSchema.index({ isActive: 1 });
productSchema.index({ createdAt: -1 });
orderSchema.index({ customerId: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ createdAt: -1 });

export const Category = mongoose.model<ICategory>('Category', categorySchema);
export const Product = mongoose.model<IProduct>('Product', productSchema);
export const Customer = mongoose.model<ICustomer>('Customer', customerSchema);
export const Order = mongoose.model<IOrder>('Order', orderSchema);
export const AdminUser = mongoose.model<IAdminUser>('AdminUser', adminUserSchema);
export const DiscountCode = mongoose.model<IDiscountCode>('DiscountCode', discountCodeSchema);