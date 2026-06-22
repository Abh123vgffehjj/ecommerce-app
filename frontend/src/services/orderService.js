import api from './api';

export const placeOrder = (payload) => api.post('/orders', payload).then((r) => r.data);
export const getMyOrders = (params) => api.get('/orders/my-orders', { params }).then((r) => r.data);
export const getOrderById = (id) => api.get(`/orders/${id}`).then((r) => r.data);
export const getAllOrders = (params) => api.get('/orders', { params }).then((r) => r.data);
export const updateOrderStatus = (id, payload) =>
  api.put(`/orders/${id}/status`, payload).then((r) => r.data);
