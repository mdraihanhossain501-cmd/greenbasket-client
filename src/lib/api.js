import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true, timeout: 20000 });

export const getErrorMessage = (err, fallback = 'Something went wrong. Please try again.') => {
  const fromServer = err?.response?.data?.message;
  if (fromServer) return fromServer;
  if (err?.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (err?.message === 'Network Error') return 'Cannot reach the server. Check your connection.';
  return fallback;
};

export default api;
