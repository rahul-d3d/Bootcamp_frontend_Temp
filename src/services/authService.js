import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';

export const authService = {
  login: (credentials) => api.post(API_ENDPOINTS.auth.login, credentials),
  register: (student) => api.post(API_ENDPOINTS.auth.register, { ...student, role: 'STUDENT' }),
  me: () => api.get(API_ENDPOINTS.auth.me),
};
