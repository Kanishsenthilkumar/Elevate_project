import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.mjs';
import Category from './models/Category.mjs';

dotenv.config();

const assignCategories = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe-store');
    console.log('Connected to MongoDB');

    // Get all categories
    const categories = await Category.find({ isActive: true });
    console.log(`Found ${categories.length} categories`);

    if (categories.length === 0) {
      console.log('No categories found. Please run seedCategories.mjs first.');
      process.exit(1);
    }

    // Get all products without categories
    const products = await Product.find({ 
      $or: [
        { categoryId: { $exists: false } },
        { categoryId: null }
      ]
    });
    
    console.log(`Found ${products.length} products without categories`);

    if (products.length === 0) {
      console.log('All products already have categories assigned.');
      process.exit(0);
    }

    // Assign categories to products based on their existing category names
    let updatedCount = 0;
    for (const product of products) {
      // Try to find matching category by name first, otherwise assign randomly
      let targetCategory = categories.find(cat => 
        cat.name.toLowerCase() === product.category?.toLowerCase()
      );
      
      if (!targetCategory) {
        targetCategory = categories[Math.floor(Math.random() * categories.length)];
      }
      
      await Product.findByIdAndUpdate(product._id, {
        categoryId: targetCategory._id,
        category: targetCategory.name // Also set the legacy category field
      });
      
      console.log(`✅ Assigned "${targetCategory.name}" to "${product.name}"`);
      updatedCount++;
    }

    console.log(`\n🎉 Successfully assigned categories to ${updatedCount} products!`);
    
    // Show final stats
    const totalProducts = await Product.countDocuments({ isActive: true });
    const categorizedProducts = await Product.countDocuments({ 
      isActive: true, 
      categoryId: { $exists: true, $ne: null } 
    });
    
    console.log(`📊 Final stats:`);
    console.log(`   Total active products: ${totalProducts}`);
    console.log(`   Products with categories: ${categorizedProducts}`);
    console.log(`   Products without categories: ${totalProducts - categorizedProducts}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error assigning categories:', error);
    process.exit(1);
  }
};

assignCategories();