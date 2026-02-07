// React Query hook wrappers for deals API.
// Use these hooks directly from your screens/components.

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listDeals,
  createDeal,
  updateDeal,
  deleteDeal
} from "../api/services/dealsService";

const queryKeys = {
  list: (params) => ["deals", "list", params],
  detail: (id) => ["deals", "detail", id]
};

export function useDealsList(params) {
  return useQuery({
    queryKey: queryKeys.list(params),
    queryFn: () => listDeals(params)
  });
}

export function useCreateDeal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDeal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["deals", "list"] });
    }
  });
}

export function useUpdateDeal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateDeal(id, payload),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: ["deals", "list"] });
    }
  });
}

export function useDeleteDeal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDeal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["deals", "list"] });
    }
  });
}

