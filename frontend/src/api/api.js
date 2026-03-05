import axios from 'axios';

/*
 * API Service — Central place for all backend API calls.
 *
 * Base URL points to the Spring Boot backend.
 * Each function corresponds to a backend endpoint.
 */

const API = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// ==================== AUTH ====================

/** Register a new user */
export const registerUser = (userData) =>
    API.post('/auth/register', userData);

/** Login with email + password */
export const loginUser = (credentials) =>
    API.post('/auth/login', credentials);

// ==================== PRODUCTS ====================

/** Get all products (optionally search with ?keyword=) */
export const getProducts = (keyword = '') =>
    API.get(`/products${keyword ? `?keyword=${keyword}` : ''}`);

/** Get a single product by ID */
export const getProductById = (id) =>
    API.get(`/products/${id}`);

/** Get products by category */
export const getProductsByCategory = (categoryId) =>
    API.get(`/products/category/${categoryId}`);

/** Create a new product (admin) */
export const createProduct = (product) =>
    API.post('/products', product);

/** Update a product (admin) */
export const updateProduct = (id, product) =>
    API.put(`/products/${id}`, product);

/** Delete a product (admin) */
export const deleteProduct = (id) =>
    API.delete(`/products/${id}`);

// ==================== CATEGORIES ====================

/** Get all categories */
export const getCategories = () =>
    API.get('/categories');

/** Create a category */
export const createCategory = (category) =>
    API.post('/categories', category);

/** Delete a category */
export const deleteCategory = (id) =>
    API.delete(`/categories/${id}`);

// ==================== CART ====================

/** Get user's cart items */
export const getCart = (userId) =>
    API.get(`/cart/${userId}`);

/** Add item to cart */
export const addToCart = (userId, productId, quantity = 1) =>
    API.post('/cart', { userId, productId, quantity });

/** Remove item from cart */
export const removeFromCart = (itemId) =>
    API.delete(`/cart/${itemId}`);

// ==================== ORDERS ====================

/** Place an order (converts cart → order) */
export const placeOrder = (userId) =>
    API.post('/orders', { userId });

/** Get user's orders */
export const getUserOrders = (userId) =>
    API.get(`/orders/${userId}`);

// ==================== ADMIN ====================

/** Get dashboard stats */
export const getAdminStats = () =>
    API.get('/admin/stats');

/** Get all users (admin) */
export const getAdminUsers = () =>
    API.get('/admin/users');

/** Get all orders (admin) */
export const getAdminOrders = () =>
    API.get('/admin/orders');

/** Update order status (admin) */
export const updateOrderStatus = (orderId, status) =>
    API.put(`/admin/orders/${orderId}/status`, { status });

export default API;
