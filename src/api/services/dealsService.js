// Deals service: all deal-related API calls.
// Example patterns:
// - listDeals({ page, stage, ownerId })
// - getDealById(id)
// - createDeal(payload)
// - updateDeal(id, payload)
// - deleteDeal(id)

import { apiClient } from "../client";
import { ENDPOINTS } from "../endpoints";

export async function listDeals(params) {
  const response = await apiClient.get(ENDPOINTS.deals.list, { params });
  // Expected response example: { data: [...deals], meta: { total, page, pageSize } }
  return response.data;
}

export async function getDealById(id) {
  const response = await apiClient.get(ENDPOINTS.deals.detail(id));
  return response.data;
}

export async function createDeal(payload) {
  const response = await apiClient.post(ENDPOINTS.deals.list, payload);
  return response.data;
}

export async function updateDeal(id, payload) {
  const response = await apiClient.put(ENDPOINTS.deals.detail(id), payload);
  return response.data;
}

export async function deleteDeal(id) {
  const response = await apiClient.delete(ENDPOINTS.deals.detail(id));
  return response.data;
}

