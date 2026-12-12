import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';
export const digitalPassService = { listMine: () => api.get(API_ENDPOINTS.digitalPasses.listMine), get: (id) => api.get(API_ENDPOINTS.digitalPasses.byId(id)) };
