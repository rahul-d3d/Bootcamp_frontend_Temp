import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';

export const eventService = {
  list: (params) => api.get(API_ENDPOINTS.events.list, { params }),
  get: (id) => api.get(API_ENDPOINTS.events.byId(id)),
  create: (payload) => api.post(API_ENDPOINTS.events.list, payload),
  update: (id, payload) => api.put(API_ENDPOINTS.events.byId(id), payload),
  remove: (id) => api.delete(API_ENDPOINTS.events.byId(id)),
};
