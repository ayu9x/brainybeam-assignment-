import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Products API
export const productsAPI = {
  // Get all products with filters
  getProducts: (params) => api.get('/products', { params }),
  
  // Get single product
  getProduct: (id) => api.get(`/products/${id}`),
  
  // Create product
  createProduct: (formData) => api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  // Update product
  updateProduct: (id, formData) => api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  // Delete product
  deleteProduct: (id) => api.delete(`/products/${id}`)
};

// Categories API
export const categoriesAPI = {
  // Get all categories
  getCategories: () => api.get('/categories'),
  
  // Create category
  createCategory: (data) => api.post('/categories', data),
  
  // Update category
  updateCategory: (id, data) => api.put(`/categories/${id}`, data),
  
  // Delete category
  deleteCategory: (id) => api.delete(`/categories/${id}`)
};
