import api from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/apiEndpoints';

export const leaderboardService = { list: (params) => api.get(API_ENDPOINTS.leaderboard.list, { params }) };
