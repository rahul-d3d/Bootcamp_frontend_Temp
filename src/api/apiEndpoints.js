// PROVISIONAL route paths. No Spring Boot controller/API specification was found.
// Confirm paths, verbs, payloads and response envelopes with the backend team.
const byId = (path, id) => `${path}/${encodeURIComponent(id)}`;

export const API_ENDPOINTS = Object.freeze({
  auth: { login: '/api/auth/login', register: '/api/auth/register', me: '/api/auth/me' },
  admin: { dashboard: '/api/admin/dashboard', users: '/api/admin/users', userById: (id) => byId('/api/admin/users', id) },
  events: { list: '/api/events', byId: (id) => byId('/api/events', id) },
  registrations: { list: '/api/registrations/my', create: '/api/registrations', byId: (id) => byId('/api/registrations', id) },
  digitalPasses: { listMine: '/api/digital-passes/my', byId: (id) => byId('/api/digital-passes', id) },
  attendance: { listMine: '/api/attendance/my', event: (id) => `/api/attendance/events/${encodeURIComponent(id)}` },
  teams: { list: '/api/teams/my', create: '/api/teams', byId: (id) => byId('/api/teams', id), members: (id) => byId('/api/teams', id) + '/members' },
  submissions: { list: '/api/submissions', create: '/api/submissions', byId: (id) => byId('/api/submissions', id) },
  evaluations: { list: '/api/evaluations/pending', byId: (id) => byId('/api/evaluations', id) },
  leaderboard: { list: '/api/leaderboard' },
});

export default API_ENDPOINTS;
