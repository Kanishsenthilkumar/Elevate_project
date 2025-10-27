import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.mjs';

dotenv.config();

const sampleProducts = [
  {
    name: "Rolex Submariner",
    sku: "ROL-SUB-001",
    description: "Iconic luxury diving watch with exceptional craftsmanship and precision.",
    price: 12500.00,
    compareAtPrice: 13000.00,
    images: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800",
      "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=800"
    ],
    category: "Luxury Watches",
    inventoryCount: 15,
    tags: ["luxury", "watches", "rolex", "diving", "premium"],
    isActive: true,
    featured: true
  },
  {
    name: "Cartier Love Bracelet",
    sku: "CAR-LOV-002",
    description: "Timeless gold bracelet that embodies eternal love and commitment.",
    price: 7800.00,
    compareAtPrice: 8200.00,
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800",
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800"
    ],
    category: "Designer Jewelry",
    inventoryCount: 8,
    tags: ["jewelry", "cartier", "bracelet", "gold", "luxury"],
    isActive: true,
    featured: true
  },
  {
    name: "MacBook Pro 16-inch M3 Max",
    sku: "APL-MBP-003",
    description: "Ultimate creative powerhouse with M3 Max chip for professional workflows.",
    price: 3999.00,
    compareAtPrice: 4299.00,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"
    ],
    category: "Premium Electronics",
    inventoryCount: 25,
    tags: ["laptop", "apple", "macbook", "m3", "professional"],
    isActive: true,
    featured: false
  },
  {
    name: "Hermès Birkin Bag",
    sku: "HER-BIR-004",
    description: "The most coveted luxury handbag, handcrafted by skilled artisans.",
    price: 24500.00,
    compareAtPrice: 25000.00,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800"
    ],
    category: "Fashion Accessories",
    inventoryCount: 3,
    tags: ["handbag", "hermes", "birkin", "leather", "luxury"],
    isActive: true,
    featured: true
  },
  {
    name: "Baccarat Crystal Chandelier",
    sku: "BAC-CHA-005",
    description: "Exquisite crystal chandelier that transforms any space into luxury.",
    price: 15600.00,
    compareAtPrice: 16500.00,
    images: [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800"
    ],
    category: "Home & Decor",
    inventoryCount: 5,
    tags: ["chandelier", "crystal", "baccarat", "lighting", "luxury"],
    isActive: true,
    featured: false
  },
  {
    name: "Patek Philippe Calatrava",
    sku: "PAT-CAL-006",
    description: "Classic dress watch representing the pinnacle of horological excellence.",
    price: 28900.00,
    compareAtPrice: 30000.00,
    images: [
      "https://images.unsplash.com/photo-1523170335258-f5c54ae6c5a1?w=800",
      "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=800"
    ],
    category: "Luxury Watches",
    inventoryCount: 4,
    tags: ["patek philippe", "calatrava", "dress watch", "swiss", "luxury"],
    isActive: true,
    featured: true
  },
  {
    name: "Van Cleef & Arpels Alhambra Necklace",
    sku: "VCA-ALH-007",
    description: "Iconic clover motif necklace crafted with precious materials.",
    price: 4200.00,
    compareAtPrice: 4400.00,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800"
    ],
    category: "Designer Jewelry",
    inventoryCount: 12,
    tags: ["necklace", "van cleef", "alhambra", "gold", "mother of pearl"],
    isActive: true,
    featured: false
  },
  {
    name: "Bang & Olufsen Beoplay A9",
    sku: "BNG-BEO-008",
    description: "Wireless speaker that combines superior sound with Scandinavian design.",
    price: 2890.00,
    compareAtPrice: 3100.00,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
    ],
    category: "Premium Electronics",
    inventoryCount: 18,
    tags: ["speaker", "bang olufsen", "wireless", "design", "audio"],
    isActive: true,
    featured: false
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe-store');
    console.log('🔌 Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${products.length} products!`);

    // Show summary
    const categories = [...new Set(products.map(p => p.category))];
    console.log(`\n📊 Created products in ${categories.length} categories:`);
    
    categories.forEach(category => {
      const categoryProducts = products.filter(p => p.category === category);
      console.log(`   ${category}: ${categoryProducts.length} products`);
    });

    console.log(`\n🌟 Featured products: ${products.filter(p => p.featured).length}`);
    console.log(`💰 Price range: $${Math.min(...products.map(p => p.price))} - $${Math.max(...products.map(p => p.price))}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();