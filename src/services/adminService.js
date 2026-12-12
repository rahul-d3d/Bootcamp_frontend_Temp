import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';
export const adminService = { dashboard: () => api.get(API_ENDPOINTS.admin.dashboard), users: (params) => api.get(API_ENDPOINTS.admin.users, { params }), updateUser: (id, payload) => api.patch(API_ENDPOINTS.admin.userById(id), payload) };
