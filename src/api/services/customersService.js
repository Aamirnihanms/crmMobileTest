// Customers service: all customer-related API calls in one place.
// Example patterns:
// - listCustomers({ page, pageSize, search, filters })
// - getCustomerById(id)
// - createCustomer(payload)
// - updateCustomer(id, payload)
// - deleteCustomer(id)

import { apiClient } from "../client";
import { ENDPOINTS } from "../endpoints";

export async function listCustomers(params) {
  // params example: { page: 1, pageSize: 20, search: "john", status: "active" }
  const response = await apiClient.get(ENDPOINTS.customers.list, {
    params
  });
  // Expected response example: { data: [...customers], meta: { total, page, pageSize } }
  return response.data;
}

export async function getCustomerById(id) {
  const response = await apiClient.get(ENDPOINTS.customers.detail(id));
  return response.data;
}

export async function createCustomer(payload) {
  // payload example: { name, email, phone, company, customFields }
  const response = await apiClient.post(ENDPOINTS.customers.list, payload);
  return response.data;
}

export async function updateCustomer(id, payload) {
  const response = await apiClient.put(ENDPOINTS.customers.detail(id), payload);
  return response.data;
}

export async function deleteCustomer(id) {
  const response = await apiClient.delete(ENDPOINTS.customers.detail(id));
  return response.data;
}

