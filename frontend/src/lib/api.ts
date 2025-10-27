const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API function
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config: RequestInit = {
    headers: getAuthHeaders(),
    ...options,
  };

  const response = await fetch(url, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || `HTTP ${response.status}: ${response.statusText}`);
  }

  return data;
}

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }
    
    return data;
  },
  
  register: async (email: string, password: string, fullName: string) => {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, fullName }),
    });
    
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }
    
    return data;
  },
  
  logout: () => {
    localStorage.removeItem('auth_token');
  },
  
  getProfile: () => apiRequest('/auth/profile'),
  
  updateProfile: (data: any) => apiRequest('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
};


// Products API
export const productsApi = {
  getAll: () => apiRequest('/products'),
  getById: (id: string) => apiRequest(`/products/${id}`),
  getByCategory: (categoryId: string) => apiRequest(`/products?category=${categoryId}`),
  getFeatured: () => apiRequest('/products?featured=true'),
};

// Categories API
export const categoriesApi = {
  getAll: () => apiRequest('/categories'),
  getById: (id: string) => apiRequest(`/categories/${id}`),
};

// Cart API
export const cartApi = {
  getCart: () => apiRequest('/cart'),
  addToCart: (productId: string, quantity: number) => apiRequest('/cart', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  }),
  updateCartItem: (itemId: string, quantity: number) => apiRequest(`/cart/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  }),
  removeFromCart: (itemId: string) => apiRequest(`/cart/${itemId}`, {
    method: 'DELETE',
  }),
  clearCart: () => apiRequest('/cart', {
    method: 'DELETE',
  }),
};

// Orders API
export const ordersApi = {
  create: (orderData: any) => apiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),
  getAll: () => apiRequest('/orders'),
  getById: (id: string) => apiRequest(`/orders/${id}`),
};

export default {
  auth: authApi,
  products: productsApi,
  categories: categoriesApi,
  cart: cartApi,
  orders: ordersApi,
};
