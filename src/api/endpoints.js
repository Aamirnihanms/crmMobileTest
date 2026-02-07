// Central place to define all API endpoint paths.
// This keeps URLs consistent and makes it easy to refactor backend routes.

export const ENDPOINTS = {
  auth: {
    // Backend expects trailing slash
    login: "/auth/login/",
    logout: "/auth/logout",
    refreshToken: "/auth/refresh"
  },
  users: {
    me: "/users/me",
    list: "/users",
    detail: (id) => `/users/${id}`
  },
  customers: {
    list: "/customers",
    detail: (id) => `/customers/${id}`
  },
  deals: {
    list: "/deals",
    detail: (id) => `/deals/${id}`
  },
  dashboard: {
    stats: "/dashboard/stats"
  },
  leads: {
    list: "/leads/",
    detail: (id) => `/leads/${id}/`
  }
};

