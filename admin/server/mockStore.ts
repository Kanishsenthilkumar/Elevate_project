// In-memory data store for development when MongoDB is unavailable
import { v4 as uuidv4 } from 'uuid';

export const mockProducts: any[] = [];
export const mockCategories: any[] = [];
export const mockOrders: any[] = [];
export const mockCustomers: any[] = [];
export const mockDiscountCodes: any[] = [];
export const mockAdminUsers: any[] = [];

// Helper to generate slug
export const generateSlug = (name: string) => {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};

// Initialize with some default data
export const initializeMockData = () => {
  // Add a default admin user
  if (mockAdminUsers.length === 0) {
    mockAdminUsers.push({
      _id: uuidv4(),
      email: 'admin@luxe.com',
      password: '$2a$12$hashed', // Mock hashed password
      fullName: 'Admin User',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  // Add a default category
  if (mockCategories.length === 0) {
    mockCategories.push({
      _id: uuidv4(),
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic products',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
};
