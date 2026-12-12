import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';

export const submissionService = {
  list: (params) => api.get(API_ENDPOINTS.submissions.list, { params }),
  create: (payload) => api.post(API_ENDPOINTS.submissions.create, payload),
  update: (id, payload) => api.put(API_ENDPOINTS.submissions.byId(id), payload),
};
