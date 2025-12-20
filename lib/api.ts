/**
 * API client for external backend communication
 * Uses credentials: "include" for httpOnly cookie auth
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

/**
 * POST request to API with JSON body
 * @param endpoint - API endpoint (e.g., "/auth/login")
 * @param data - Request body object
 * @returns Parsed JSON response
 * @throws Error with message from API or "Request failed"
 */
export async function apiPost<T>(endpoint: string, data: object): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // Important: sends/receives cookies
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  return res.json();
}

/**
 * GET request to API
 * @param endpoint - API endpoint (e.g., "/auth/me")
 * @returns Parsed JSON response
 * @throws Error if request fails
 */
export async function apiGet<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Request failed");
  return res.json();
}
