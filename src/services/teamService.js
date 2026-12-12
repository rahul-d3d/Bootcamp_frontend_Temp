import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';

export const teamService = {
  listMine: () => api.get(API_ENDPOINTS.teams.list),
  create: (payload) => api.post(API_ENDPOINTS.teams.create, payload),
  addMember: (teamId, payload) => api.post(API_ENDPOINTS.teams.members(teamId), payload),
  removeMember: (teamId, memberId) => api.delete(`${API_ENDPOINTS.teams.members(teamId)}/${encodeURIComponent(memberId)}`),
};
