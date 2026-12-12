import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';

export const registrationService = {
  listMine: () => api.get(API_ENDPOINTS.registrations.list),
  register: (eventId) => api.post(API_ENDPOINTS.registrations.create, { eventId }),
  cancel: (id) => api.delete(API_ENDPOINTS.registrations.byId(id)),
};
