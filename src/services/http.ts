import { env } from "@/lib/env";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: Record<string, string>;
}

async function request<TResponse, TBody = unknown>(
  path: string,
  options: RequestOptions<TBody> = {}
): Promise<TResponse> {
  const { method = "GET", body, headers = {} } = options;

  const res = await fetch(`${env.NEXT_PUBLIC_APP_URL}/api${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message ?? "Request failed");
  }

  if (res.status === 204) return undefined as TResponse;
  return res.json() as Promise<TResponse>;
}

export const http = {
  get: <T>(path: string, headers?: Record<string, string>) =>
    request<T>(path, { method: "GET", headers }),

  post: <T, B = unknown>(path: string, body: B, headers?: Record<string, string>) =>
    request<T, B>(path, { method: "POST", body, headers }),

  put: <T, B = unknown>(path: string, body: B, headers?: Record<string, string>) =>
    request<T, B>(path, { method: "PUT", body, headers }),

  patch: <T, B = unknown>(path: string, body: B, headers?: Record<string, string>) =>
    request<T, B>(path, { method: "PATCH", body, headers }),

  delete: <T>(path: string, headers?: Record<string, string>) =>
    request<T>(path, { method: "DELETE", headers }),
};
