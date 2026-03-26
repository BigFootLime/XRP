import "server-only";

import { env } from "@/lib/env";

export function createErpClient() {
  if (!env.ERP_API_URL) {
    throw new Error("ERP_API_URL is not configured.");
  }

  const buildHeaders = () => {
    const headers = new Headers({
      "Content-Type": "application/json"
    });

    if (env.ERP_API_KEY) {
      headers.set("Authorization", `Bearer ${env.ERP_API_KEY}`);
    }

    return headers;
  };

  return {
    async get<T>(path: string): Promise<T> {
      const response = await fetch(new URL(path, env.ERP_API_URL), {
        headers: buildHeaders(),
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`ERP GET ${path} failed with status ${response.status}`);
      }

      return response.json() as Promise<T>;
    },
    async post<T>(path: string, body: unknown): Promise<T> {
      const response = await fetch(new URL(path, env.ERP_API_URL), {
        method: "POST",
        headers: buildHeaders(),
        body: JSON.stringify(body),
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`ERP POST ${path} failed with status ${response.status}`);
      }

      return response.json() as Promise<T>;
    }
  };
}
