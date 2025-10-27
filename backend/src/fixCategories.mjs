import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.mjs';
import Category from './models/Category.mjs';

dotenv.config();

const fixCategoryAssignments = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe-store');
    console.log('Connected to MongoDB');

    const categories = await Category.find({ isActive: true });
    console.log(`Found ${categories.length} categories`);

    // Create category mapping by name
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.name.toLowerCase()] = cat;
    });

    // Define correct product-category mappings
    const productCategoryMappings = [
      { productName: 'Rolex Submariner', categoryName: 'Luxury Watches' },
      { productName: 'Cartier Love Bracelet', categoryName: 'Designer Jewelry' },
      { productName: 'MacBook Pro 16-inch M3 Max', categoryName: 'Premium Electronics' },
      { productName: 'Hermès Birkin Bag', categoryName: 'Fashion Accessories' },
      { productName: 'Baccarat Crystal Chandelier', categoryName: 'Home & Decor' },
      { productName: 'Patek Philippe Calatrava', categoryName: 'Luxury Watches' },
      { productName: 'Van Cleef & Arpels Alhambra Necklace', categoryName: 'Designer Jewelry' },
      { productName: 'Bang & Olufsen Beoplay A9', categoryName: 'Premium Electronics' }
    ];

    let updatedCount = 0;
    
    for (const mapping of productCategoryMappings) {
      const product = await Product.findOne({ name: mapping.productName });
      const category = categoryMap[mapping.categoryName.toLowerCase()];
      
      if (product && category) {
        await Product.findByIdAndUpdate(product._id, {
          categoryId: category._id,
          category: category.name
        });
        
        console.log(`✅ Fixed "${product.name}" -> "${category.name}"`);
        updatedCount++;
      } else {
        console.log(`❌ Could not find product "${mapping.productName}" or category "${mapping.categoryName}"`);
      }
    }

    console.log(`\n🎉 Successfully fixed ${updatedCount} product-category assignments!`);
    
    // Final verification
    const products = await Product.find({ isActive: true }).populate('categoryId', 'name');
    console.log('\n📊 Final category assignments:');
    
    for (const product of products) {
      const categoryName = product.categoryId?.name || 'No Category';
      console.log(`  ${product.name} -> ${categoryName}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing categories:', error);
    process.exit(1);
  }
};

fixCategoryAssignments();