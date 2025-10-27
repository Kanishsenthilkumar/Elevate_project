import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.mjs';
import Category from './models/Category.mjs';

dotenv.config();

const checkCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe-store');
    console.log('Connected to MongoDB');

    const products = await Product.find({ isActive: true }).select('name category categoryId');
    const categories = await Category.find({ isActive: true }).select('name');

    console.log('\n📊 Categories:');
    categories.forEach(cat => {
      console.log(`  - ${cat.name} (${cat._id})`);
    });

    console.log('\n📦 Products and their categories:');
    for (const product of products) {
      const categoryName = product.category || 'None';
      const categoryId = product.categoryId || 'None';
      console.log(`  ${product.name}:`);
      console.log(`    Category: ${categoryName}`);
      console.log(`    CategoryId: ${categoryId}`);
    }

    console.log('\n📈 Summary:');
    console.log(`Total products: ${products.length}`);
    const withCategory = products.filter(p => p.category && p.category !== '');
    const withCategoryId = products.filter(p => p.categoryId);
    console.log(`Products with category name: ${withCategory.length}`);
    console.log(`Products with categoryId: ${withCategoryId.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkCategories();