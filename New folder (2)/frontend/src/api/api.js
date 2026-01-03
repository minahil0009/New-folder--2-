import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Departments API
export const fetchDepartments = () => api.get('/departments');
export const fetchDepartment = (id) => api.get(`/departments/${id}`);
export const addDepartment = (data) => api.post('/departments', data);
export const modifyDepartment = (id, data) => api.put(`/departments/${id}`, data);
export const removeDepartment = (id) => api.delete(`/departments/${id}`);

// Vendors API
export const fetchVendors = () => api.get('/vendors');
export const fetchVendor = (id) => api.get(`/vendors/${id}`);
export const addVendor = (data) => api.post('/vendors', data);
export const modifyVendor = (id, data) => api.put(`/vendors/${id}`, data);
export const removeVendor = (id) => api.delete(`/vendors/${id}`);

// Items API
export const fetchItems = () => api.get('/items');
export const fetchItem = (id) => api.get(`/items/${id}`);
export const getReorderAlerts = () => api.get('/items/alerts/reorder');
export const addItem = (data) => {
  console.log('Sending item data:', data);
  return api.post('/items', data);
};
export const modifyItem = (id, data) => api.put(`/items/${id}`, data);
export const removeItem = (id) => api.delete(`/items/${id}`);

// Inventory Logs API
export const fetchInventoryLogs = () => api.get('/inventory-logs');
export const fetchItemLogs = (itemId) => api.get(`/inventory-logs/item/${itemId}`);
export const recordIncoming = (data) => api.post('/inventory-logs/incoming', data);
export const recordOutgoing = (data) => api.post('/inventory-logs/outgoing', data);

export default api;
