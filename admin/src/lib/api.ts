const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API function with timeout
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
  
  const config: RequestInit = {
    headers: getAuthHeaders(),
    ...options,
    signal: controller.signal,
  };

  try {
    const response = await fetch(url, config);
    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return data;
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout - server not responding');
    }
    throw error;
  }
}

// Categories API
export const categoriesApi = {
  getAll: () => apiRequest('/categories'),
  create: (category: any) => apiRequest('/categories', {
    method: 'POST',
    body: JSON.stringify(category),
  }),
  update: (id: string, category: any) => apiRequest(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(category),
  }),
  delete: (id: string) => apiRequest(`/categories/${id}`, { method: 'DELETE' }),
};

// Products API
export const productsApi = {
  getAll: () => apiRequest('/products'),
  create: (product: any) => apiRequest('/products', {
    method: 'POST',
    body: JSON.stringify(product),
  }),
  update: (id: string, product: any) => apiRequest(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(product),
  }),
  delete: (id: string) => apiRequest(`/products/${id}`, { method: 'DELETE' }),
};

// Customers API
export const customersApi = {
  getAll: () => apiRequest('/customers'),
  create: (customer: any) => apiRequest('/customers', {
    method: 'POST',
    body: JSON.stringify(customer),
  }),
  update: (id: string, customer: any) => apiRequest(`/customers/${id}`, {
    method: 'PUT',
    body: JSON.stringify(customer),
  }),
  delete: (id: string) => apiRequest(`/customers/${id}`, { method: 'DELETE' }),
};

// Orders API
export const ordersApi = {
  getAll: () => apiRequest('/orders'),
  create: (order: any) => apiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify(order),
  }),
  update: (id: string, order: any) => apiRequest(`/orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify(order),
  }),
  delete: (id: string) => apiRequest(`/orders/${id}`, { method: 'DELETE' }),
};

// Discount Codes API
export const discountCodesApi = {
  getAll: () => apiRequest('/discount-codes'),
  create: (code: any) => apiRequest('/discount-codes', {
    method: 'POST',
    body: JSON.stringify(code),
  }),
  update: (id: string, code: any) => apiRequest(`/discount-codes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(code),
  }),
  delete: (id: string) => apiRequest(`/discount-codes/${id}`, { method: 'DELETE' }),
};

// Admin Users API
export const adminApi = {
  getAll: () => apiRequest('/admin'),
  create: (admin: any) => apiRequest('/admin', {
    method: 'POST',
    body: JSON.stringify(admin),
  }),
  update: (id: string, admin: any) => apiRequest(`/admin/${id}`, {
    method: 'PUT',
    body: JSON.stringify(admin),
  }),
  delete: (id: string) => apiRequest(`/admin/${id}`, { method: 'DELETE' }),
};

// Auth API
export const authApi = {
  login: (email: string, password: string) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
  profile: () => apiRequest('/auth/profile'),
  updateProfile: (data: any) => apiRequest('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  changePassword: (currentPassword: string, newPassword: string) => apiRequest('/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify({ currentPassword, newPassword }),
  }),
  verify: () => apiRequest('/auth/verify'),
};

// Dashboard API
export const dashboardApi = {
  getStats: () => apiRequest('/dashboard/stats'),
};
