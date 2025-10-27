const API_BASE = 'http://localhost:5001/api';

// Products API for customer store
export const productAPI = {
  // Get all active products (for store frontend)
  getProducts: async (filters = {}) => {
    try {
      const { category, categoryId, search, featured, limit } = filters;
      const params = new URLSearchParams();
      
      // Prioritize categoryId over category name
      if (categoryId && categoryId !== 'All') {
        params.append('categoryId', categoryId);
      } else if (category && category !== 'All') {
        params.append('category', category);
      }
      if (search) params.append('search', search);
      if (featured) params.append('featured', featured);
      if (limit) params.append('limit', limit);
      
      const response = await fetch(`${API_BASE}/products?${params}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  // Get single product
  getProduct: async (id) => {
    try {
      const response = await fetch(`${API_BASE}/products/${id}`);
      if (!response.ok) throw new Error('Failed to fetch product');
      return await response.json();
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      const response = await fetch(`${API_BASE}/categories`);
      if (!response.ok) throw new Error('Failed to fetch categories');
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  }
};

// Orders API for customer store
export const orderAPI = {
  // Create new order
  createOrder: async (orderData) => {
    try {
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });
      if (!response.ok) throw new Error('Failed to create order');
      return await response.json();
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_BASE}/health`);
    return await response.json();
  } catch (error) {
    console.error('Backend not reachable:', error);
    return { status: 'ERROR', message: 'Backend not available' };
  }
};
