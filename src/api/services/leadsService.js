// Leads API: paginated list. Uses next URL for infinite scroll to avoid memory bloat.

import { apiClient } from "../client";
import { ENDPOINTS } from "../endpoints";

const PAGE_SIZE_FIRST = 100;
const PAGE_SIZE_NEXT = 50;

/**
 * Fetch leads. Either pass { page, page_size } or { nextUrl } for next page.
 * @returns { count, next, previous, results }
 */
export async function getLeads(params = {}) {
  const { page = 1, page_size, search, nextUrl } = params;
  const size = page === 1 ? PAGE_SIZE_FIRST : PAGE_SIZE_NEXT;

  if (nextUrl) {
    // Use path + search so request goes to apiClient's baseURL (baseURL already has /api).
    let url = nextUrl;
    if (nextUrl.startsWith("http")) {
      const u = new URL(nextUrl);
      const path = u.pathname.replace(/^\/api/, "") || "/leads/";
      url = path + u.search;
    }
    if (__DEV__) console.log("[leadsService] getLeads nextUrl -> request path:", url);
    const response = await apiClient.get(url);
    return response.data;
  }

  const response = await apiClient.get(ENDPOINTS.leads.list, {
    params: { page, page_size: page_size ?? size, search }
  });
  return response.data;
}

export async function getLeadById(id) {
  const response = await apiClient.get(ENDPOINTS.leads.detail(id));
  return response.data;
}
