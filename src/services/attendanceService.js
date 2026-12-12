import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';
export const attendanceService = { listMine: () => api.get(API_ENDPOINTS.attendance.listMine), forEvent: (eventId) => api.get(API_ENDPOINTS.attendance.event(eventId)) };
