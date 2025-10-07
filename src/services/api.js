import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur response
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('🚨 Erreur 401 détectée:', error.config?.url, error.response?.data);
      console.log('🔍 Token actuel:', localStorage.getItem('authToken'));
      // Temporairement désactivé pour debug
      // localStorage.removeItem('authToken');
      // localStorage.removeItem('userInfo');
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API Auth
export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  logout: () => apiClient.post('/auth/logout'),
  getProfile: () => apiClient.get('/auth/profile'),
};

// API Produits
export const productAPI = {
  getAll: (params) => apiClient.get('/products', { params }),
  getById: (id) => apiClient.get(`/products/${id}`),
  create: (productData) => apiClient.post('/products', productData),
  update: (id, productData) => apiClient.put(`/products/${id}`, productData),
  delete: (id) => apiClient.delete(`/products/${id}`),
  getByCategory: (categoryId) => apiClient.get(`/products/category/${categoryId}`),
  getFeatured: () => apiClient.get('/products/featured'),
  search: (query) => apiClient.get(`/products/search?q=${query}`),
};

// API Catégories
export const categoryAPI = {
  getAll: () => apiClient.get('/categories'),
  getById: (id) => apiClient.get(`/categories/${id}`),
  create: (categoryData) => apiClient.post('/categories', categoryData),
  update: (id, categoryData) => apiClient.put(`/categories/${id}`, categoryData),
  delete: (id) => apiClient.delete(`/categories/${id}`),
};

// API Commandes
export const orderAPI = {
  getAll: (params) => apiClient.get('/orders', { params }),
  getById: (id) => apiClient.get(`/orders/${id}`),
  create: (orderData) => apiClient.post('/orders', orderData),
  updateStatus: (id, status) => apiClient.put(`/orders/${id}/status`, { status }),
  cancel: (id) => apiClient.put(`/orders/${id}/cancel`),
  getUserOrders: (userId) => apiClient.get(`/orders/user/${userId}`),
};

// API Panier
export const cartAPI = {
  get: () => apiClient.get('/cart'),
  addItem: (productId, quantity) => apiClient.post('/cart/items', { productId, quantity }),
  updateItem: (itemId, quantity) => apiClient.put(`/cart/items/${itemId}`, { quantity }),
  removeItem: (itemId) => apiClient.delete(`/cart/items/${itemId}`),
  clear: () => apiClient.delete('/cart'),
};

// API Utilisateurs
export const userAPI = {
  getAll: (params) => apiClient.get('/users', { params }),
  getById: (id) => apiClient.get(`/users/${id}`),
  update: (id, userData) => apiClient.put(`/users/${id}`, userData),
  delete: (id) => apiClient.delete(`/users/${id}`),
  updateProfile: (userData) => apiClient.put('/users/profile', userData),
};

// API Admin
export const adminAPI = {
  getStatistics: () => apiClient.get('/admin/statistics'),
  getUsers: (params) => apiClient.get('/admin/users', { params }),
  updateUserRole: (userId, role) => apiClient.put(`/admin/users/${userId}/role`, { role }),
  banUser: (userId) => apiClient.put(`/admin/users/${userId}/ban`),
  unbanUser: (userId) => apiClient.put(`/admin/users/${userId}/unban`),
  getCategories: () => apiClient.get('/admin/categories'),
  createCategory: (categoryData) => apiClient.post('/admin/categories', categoryData),
  updateCategory: (id, categoryData) => apiClient.put(`/admin/categories/${id}`, categoryData),
  deleteCategory: (id) => apiClient.delete(`/admin/categories/${id}`),
  getProducts: (params) => apiClient.get('/admin/products', { params }),
  approveProduct: (id) => apiClient.put(`/admin/products/${id}/approve`),
  rejectProduct: (id) => apiClient.put(`/admin/products/${id}/reject`),
  deleteProduct: (id) => apiClient.delete(`/admin/products/${id}`),
  getOrders: (params) => apiClient.get('/admin/orders', { params }),
  updateOrderStatus: (id, status) => apiClient.put(`/admin/orders/${id}/status`, { status }),
};

// API Vendeur
export const sellerAPI = {
  getProducts: (params) => apiClient.get('/seller/products', { params }),
  createProduct: (productData) => apiClient.post('/seller/products', productData),
  updateProduct: (id, productData) => apiClient.put(`/seller/products/${id}`, productData),
  deleteProduct: (id) => apiClient.delete(`/seller/products/${id}`),
  getOrders: (params) => apiClient.get('/seller/orders', { params }),
  updateOrderStatus: (id, status) => apiClient.put(`/seller/orders/${id}/status`, { status }),
  getStatistics: () => apiClient.get('/seller/statistics'),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return apiClient.post('/seller/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  uploadProductImages: (productId, files) => {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append(`images`, file);
    });
    return apiClient.post(`/seller/products/${productId}/images`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

// API Client
export const customerAPI = {
  getProfile: () => apiClient.get('/customer/profile'),
  updateProfile: (profileData) => apiClient.put('/customer/profile', profileData),
  getAddresses: () => apiClient.get('/customer/addresses'),
  addAddress: (addressData) => apiClient.post('/customer/addresses', addressData),
  updateAddress: (id, addressData) => apiClient.put(`/customer/addresses/${id}`, addressData),
  deleteAddress: (id) => apiClient.delete(`/customer/addresses/${id}`),
  getOrders: () => apiClient.get('/customer/orders'),
  getOrderById: (id) => apiClient.get(`/customer/orders/${id}`),
  getWishlist: () => apiClient.get('/customer/wishlist'),
  addToWishlist: (productId) => apiClient.post('/customer/wishlist', { productId }),
  removeFromWishlist: (productId) => apiClient.delete(`/customer/wishlist/${productId}`),
};

export default apiClient;