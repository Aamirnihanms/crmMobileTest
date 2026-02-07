// React Query hook wrapper for dashboard stats API.
// Example usage in a screen:
// const { data, isLoading } = useDashboardStats({ range: "7d" });

import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "../api/services/dashboardService";

const queryKeys = {
  stats: (params) => ["dashboard", "stats", params]
};

export function useDashboardStats(params) {
  return useQuery({
    queryKey: queryKeys.stats(params),
    queryFn: () => getDashboardStats(params)
  });
}

