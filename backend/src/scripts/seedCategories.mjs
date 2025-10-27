import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from '../models/Category.mjs';
import Product from '../models/Product.mjs';

// Load environment variables
dotenv.config();

// Luxury categories for LUX3
const categories = [
  {
    name: 'Luxury Watches',
    slug: 'luxury-watches',
    description: 'Premium timepieces and luxury watches',
    isActive: true
  },
  {
    name: 'Premium Electronics',
    slug: 'premium-electronics',
    description: 'High-end electronic devices and gadgets',
    isActive: true
  },
  {
    name: 'Designer Fashion',
    slug: 'designer-fashion',
    description: 'Designer clothing and fashion accessories',
    isActive: true
  },
  {
    name: 'Fine Jewelry',
    slug: 'fine-jewelry',
    description: 'Luxury jewelry and precious accessories',
    isActive: true
  },
  {
    name: 'Designer Handbags',
    slug: 'designer-handbags',
    description: 'Luxury handbags and designer accessories',
    isActive: true
  },
  {
    name: 'Premium Audio',
    slug: 'premium-audio',
    description: 'High-end audio equipment and headphones',
    isActive: true
  },
  {
    name: 'Home & Decor',
    slug: 'home-decor',
    description: 'Luxury home accessories and decor items',
    isActive: true
  },
  {
    name: 'Beauty & Wellness',
    slug: 'beauty-wellness',
    description: 'Premium beauty and wellness products',
    isActive: true
  }
];

// Product-to-category mapping based on product names
const productCategoryMapping = {
  'dyson supersonic hair dryer': 'Premium Electronics',
  'devialet phantom': 'Premium Audio',
  'louis vuitton horizon light up earphones': 'Premium Audio',
  'tag heuer connected calibre e4 smartwatch': 'Luxury Watches',
  'phone 16 pro max': 'Premium Electronics',
  'bang & olufsen beoplay h95 headphones': 'Premium Audio',
  'silk dress': 'Designer Fashion',
  'satin dress': 'Designer Fashion',
  'leather jacket': 'Designer Fashion',
  'italian suit': 'Designer Fashion',
  'jumpsuit': 'Designer Fashion',
  'blazer': 'Designer Fashion',
  'cashmere sweater': 'Designer Fashion'
};

async function seedCategories() {
  try {
    // Connect to MongoDB (use MONGO_URI from .env)
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/luxeDB';
    console.log('🔗 Connecting to:', mongoUri.replace(/:([^@]+)@/, ':***@'));
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Clear existing categories
    await Category.deleteMany({});
    console.log('🗑️  Cleared existing categories');

    // Insert new categories
    const result = await Category.insertMany(categories);
    console.log(`✅ Successfully added ${result.length} categories:`);
    result.forEach(cat => console.log(`   - ${cat.name} (${cat._id})`));

    // Create a map of category names to IDs
    const categoryMap = {};
    result.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    // Update existing products with categories
    const products = await Product.find({});
    console.log(`\n🔄 Found ${products.length} products to update`);

    let updatedCount = 0;
    for (const product of products) {
      let categoryName = null;
      const productNameLower = product.name.toLowerCase();
      
      // Try exact mapping first
      if (productCategoryMapping[productNameLower]) {
        categoryName = productCategoryMapping[productNameLower];
      } else {
        // Try partial matching
        for (const [namePattern, catName] of Object.entries(productCategoryMapping)) {
          if (productNameLower.includes(namePattern.toLowerCase())) {
            categoryName = catName;
            break;
          }
        }
      }
      
      // If no specific mapping found, assign based on general patterns
      if (!categoryName) {
        if (productNameLower.includes('watch') || productNameLower.includes('smartwatch')) {
          categoryName = 'Luxury Watches';
        } else if (productNameLower.includes('headphone') || productNameLower.includes('earphone') || 
                   productNameLower.includes('speaker') || productNameLower.includes('audio')) {
          categoryName = 'Premium Audio';
        } else if (productNameLower.includes('dress') || productNameLower.includes('suit') || 
                   productNameLower.includes('jacket') || productNameLower.includes('blazer') || 
                   productNameLower.includes('sweater') || productNameLower.includes('jumpsuit')) {
          categoryName = 'Designer Fashion';
        } else if (productNameLower.includes('phone') || productNameLower.includes('dryer') || 
                   productNameLower.includes('electronic')) {
          categoryName = 'Premium Electronics';
        } else if (productNameLower.includes('bag') || productNameLower.includes('handbag')) {
          categoryName = 'Designer Handbags';
        } else if (productNameLower.includes('jewelry') || productNameLower.includes('necklace') || 
                   productNameLower.includes('ring')) {
          categoryName = 'Fine Jewelry';
        } else {
          // Default category for unmatched products
          categoryName = 'Premium Electronics';
        }
      }
      
      // Update the product with category and categoryId
      if (categoryName && categoryMap[categoryName]) {
        await Product.findByIdAndUpdate(product._id, {
          category: categoryName,
          categoryId: categoryMap[categoryName]
        });
        console.log(`   ✅ Updated "${product.name}" -> ${categoryName}`);
        updatedCount++;
      }
    }

    console.log(`\n📊 Summary:`);
    console.log(`   - Categories created: ${result.length}`);
    console.log(`   - Products updated: ${updatedCount}`);
    console.log('\n✨ Categories seeded and products updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding categories:', error);
    process.exit(1);
  }
}

seedCategories();
