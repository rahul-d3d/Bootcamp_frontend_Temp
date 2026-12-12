import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';

export const evaluationService = {
  pending: () => api.get(API_ENDPOINTS.evaluations.list),
  get: (submissionId) => api.get(API_ENDPOINTS.evaluations.byId(submissionId)),
  submit: (submissionId, payload) => api.post(API_ENDPOINTS.evaluations.byId(submissionId), payload),
};
