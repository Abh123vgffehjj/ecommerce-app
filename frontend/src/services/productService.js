import api from './api';

export const getProducts = (params) => api.get('/products', { params }).then((r) => r.data);
export const getCategories = () => api.get('/products/categories').then((r) => r.data);
export const getProductById = (id) => api.get(`/products/${id}`).then((r) => r.data);
export const createProduct = (payload) =>
  api
    .post('/products', payload, {
      headers: payload instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
    })
    .then((r) => r.data);
export const updateProduct = (id, payload) =>
  api
    .put(`/products/${id}`, payload, {
      headers: payload instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
    })
    .then((r) => r.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`).then((r) => r.data);
export const addProductReview = (id, payload) =>
  api.post(`/products/${id}/reviews`, payload).then((r) => r.data);
