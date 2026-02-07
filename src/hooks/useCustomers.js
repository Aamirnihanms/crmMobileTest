// React Query hook wrapper for customers API.
// This pattern:
// - Keeps all query keys consistent.
// - Encapsulates API + caching logic away from screens.

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer
} from "../api/services/customersService";

const queryKeys = {
  list: (params) => ["customers", "list", params],
  detail: (id) => ["customers", "detail", id]
};

export function useCustomersList(params) {
  return useQuery({
    queryKey: queryKeys.list(params),
    queryFn: () => listCustomers(params)
  });
}

export function useCreateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      // Invalidate list so UI refreshes with the new customer.
      queryClient.invalidateQueries({ queryKey: ["customers", "list"] });
    }
  });
}

export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateCustomer(id, payload),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: ["customers", "list"] });
    }
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers", "list"] });
    }
  });
}

