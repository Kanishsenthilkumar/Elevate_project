import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.mjs';

dotenv.config();

const seedCategories = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe-store');
    console.log('Connected to MongoDB');

    // Clear existing categories
    await Category.deleteMany({});
    console.log('Cleared existing categories');

    // Create sample categories
    const categories = [
      {
        name: 'Luxury Watches',
        slug: 'luxury-watches',
        description: 'Premium timepieces from renowned brands',
        isActive: true
      },
      {
        name: 'Designer Jewelry',
        slug: 'designer-jewelry',
        description: 'Exquisite jewelry pieces and accessories',
        isActive: true
      },
      {
        name: 'Premium Electronics',
        slug: 'premium-electronics',
        description: 'High-end electronic devices and gadgets',
        isActive: true
      },
      {
        name: 'Fashion Accessories',
        slug: 'fashion-accessories',
        description: 'Luxury fashion accessories and lifestyle products',
        isActive: true
      },
      {
        name: 'Home & Decor',
        slug: 'home-decor',
        description: 'Premium home decor and lifestyle items',
        isActive: true
      }
    ];

    // Insert categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`✅ Created ${createdCategories.length} categories:`);
    
    createdCategories.forEach(cat => {
      console.log(`   - ${cat.name} (ID: ${cat._id})`);
    });

    console.log('\n🎉 Category seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();