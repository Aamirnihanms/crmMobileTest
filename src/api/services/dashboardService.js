// Dashboard service: aggregations and high-level statistics.
// Example patterns:
// - getDashboardStats({ range, filters })

import { apiClient } from "../client";
import { ENDPOINTS } from "../endpoints";

export async function getDashboardStats(params) {
  // params example: { range: "7d", ownerId, teamId }
  const response = await apiClient.get(ENDPOINTS.dashboard.stats, {
    params
  });

  // Expected response example:
  // {
  //   totals: { customers, deals, wonDeals, revenue },
  //   charts: { revenueByMonth: [...], dealsByStage: [...] }
  // }
  return response.data;
}

