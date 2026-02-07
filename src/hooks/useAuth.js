// React Query + local store hooks for authentication flows.
// Pattern:
// - useLoginMutation: calls authService.login, stores tokens/user on success.
// - useLogoutMutation: clears auth state and optionally calls backend logout.

import { useMutation } from "@tanstack/react-query";
import { login, logout } from "../api/services/authService";
import { useAuthStore } from "../store/authStore";

export function useLoginMutation() {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      // Backend response structure:
      // {
      //   refresh: string,
      //   access: string,
      //   user: {...},
      //   permissions: {...}
      // }
      setAuth({
        accessToken: data.access,
        refreshToken: data.refresh,
        user: data.user,
        permissions: data.permissions
      });
    }
  });
}

export function useLogoutMutation() {
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      // Always clear auth, regardless of API success/failure.
      clearAuth();
    }
  });
}

