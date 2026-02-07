// Auth service: contains all authentication-related API calls.
// Each function here should:
// - Accept a clear input object.
// - Call the appropriate endpoint using apiClient.
// - Return response.data (never raw Axios response) or throw error.

import { apiClient } from "../client";
import { ENDPOINTS } from "../endpoints";

export async function login({ email, password }) {
  // Example structure for login:
  // - POST request with email/password
  // - Response should contain accessToken, refreshToken, and user info.
  const response = await apiClient.post(ENDPOINTS.auth.login, {
    email,
    password
  });

  // TODO: Adjust to match your backend's response structure.
  return response.data;
}

export async function logout() {
  // Optional: Call backend logout to invalidate refresh token/session.
  const response = await apiClient.post(ENDPOINTS.auth.logout);
  return response.data;
}

export async function refreshToken(refreshTokenValue) {
  // Refresh access token using a refresh token.
  const response = await apiClient.post(ENDPOINTS.auth.refreshToken, {
    refreshToken: refreshTokenValue
  });
  return response.data;
}

