import { env } from "./env";

export const API_BASE_URL = env.NEXT_PUBLIC_APP_URL;

export async function fetcher<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${url}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message ?? "An API error occurred");
  }

  return res.json() as Promise<T>;
}
