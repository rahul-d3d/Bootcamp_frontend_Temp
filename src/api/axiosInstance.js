import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('cems.accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const statusCopy = {
  400: 'Please review the information and try again.',
  401: 'Your session has expired. Please sign in again.',
  403: 'You do not have permission to do that.',
  404: 'The requested item could not be found.',
  409: 'This action conflicts with the current event state.',
  500: 'The server had a problem. Please try again shortly.',
};

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const payload = error.response?.data;
    const message = payload?.message || payload?.error?.message || statusCopy[status] ||
      (error.response ? 'Something went wrong while processing your request.' : 'Cannot reach the API. Check that the backend is running.');
    if (status === 401) {
      localStorage.removeItem('cems.accessToken');
      window.dispatchEvent(new CustomEvent('cems:session-expired'));
    }
    const apiError = new Error(message, { cause: error });
    apiError.status = status ?? null;
    apiError.details = payload?.details || payload?.errors || null;
    return Promise.reject(apiError);
  },
);

export default axiosInstance;
