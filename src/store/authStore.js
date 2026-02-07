// Auth store using Zustand.
// Responsibilities:
// - Keep auth tokens and current user in memory.
// - Provide actions: setAuth, clearAuth.
// - Optionally persist to secure storage (not implemented here).

import { create } from "zustand";

export const useAuthStore = create((set) => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  permissions: null,

  setAuth: ({ accessToken, refreshToken, user, permissions }) =>
    set({
      accessToken,
      refreshToken,
      user,
      permissions: permissions ?? null
    }),

  clearAuth: () =>
    set({
      accessToken: null,
      refreshToken: null,
      user: null,
      permissions: null
    })
}));

