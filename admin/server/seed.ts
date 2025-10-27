import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { AdminUser } from './models';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe-admin';

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin user already exists
    const existingAdmin = await AdminUser.findOne({ email: 'admin@luxe.com' });
    
    if (existingAdmin) {
      console.log('Default admin user already exists');
      console.log('Email: admin@luxe.com');
      console.log('Use the existing password or reset it through the database');
      process.exit(0);
    }

    // Create default admin user
    const defaultAdmin = new AdminUser({
      email: 'admin@luxe.com',
      password: 'demo123',
      fullName: 'Luxe Administrator',
      role: 'admin',
    });

    await defaultAdmin.save();
    
    console.log('✅ Database seeded successfully!');
    console.log('\n🔑 Default Admin Credentials:');
    console.log('Email: admin@luxe.com');
    console.log('Password: demo123');
    console.log('\n⚠️  Please change the default password after first login!');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run seeding
seedDatabase();