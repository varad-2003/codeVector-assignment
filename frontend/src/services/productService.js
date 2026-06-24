import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

export const fetchProducts = async ({ category, cursor, limit }) => {
  const params = { limit };
  if (category) params.category = category;
  if (cursor) params.cursor = cursor;

  const response = await apiClient.get('/products', { params });
  return response.data;
};
