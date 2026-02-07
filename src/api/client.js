// Central Axios client configuration.
// - Set baseURL to your backend URL.
// - Attach auth token (if any) to every request.
// - Handle global errors here (e.g., 401 -> logout).

import axios from "axios";
import { useAuthStore } from "../store/authStore";

// Base URL for the CRM backend API.
// All endpoints below are relative to this `/api` root.
const API_BASE_URL = "https://api.crm.dev.luminartechnohub.com/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000
});

// Request interceptor to add auth headers.
apiClient.interceptors.request.use(
  async (config) => {
    const token = useAuthStore.getState().accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for global error handling.
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // TODO: Handle 401: invalidate session and redirect to login.
    // if (error?.response?.status === 401) { authStore.getState().logout(); }
    return Promise.reject(error);
  }
);

