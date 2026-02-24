import type { ODataCollection } from "./types/entities";

const BASE_URL = "/api/data/v9.2";

async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "OData-MaxVersion": "4.0",
      "OData-Version": "4.0",
      Prefer: 'odata.include-annotations="*"',
      ...((options.headers as Record<string, string>) ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    throw new Error(
      `Dataverse API error ${response.status}: ${response.statusText}${errorBody ? ` - ${errorBody}` : ""}`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const dataverseClient = {
  async list<T>(
    entitySet: string,
    options?: {
      select?: string[];
      expand?: string[];
      filter?: string;
      orderby?: string;
      top?: number;
      search?: string;
    }
  ): Promise<ODataCollection<T>> {
    const params = new URLSearchParams();
    if (options?.select?.length) {
      params.set("$select", options.select.join(","));
    }
    if (options?.expand?.length) {
      params.set("$expand", options.expand.join(","));
    }
    if (options?.filter) {
      params.set("$filter", options.filter);
    }
    if (options?.orderby) {
      params.set("$orderby", options.orderby);
    }
    if (options?.top) {
      params.set("$top", String(options.top));
    }
    params.set("$count", "true");

    const query = params.toString();
    return request<ODataCollection<T>>(
      `${BASE_URL}/${entitySet}${query ? `?${query}` : ""}`
    );
  },

  async get<T>(entitySet: string, id: string, select?: string[]): Promise<T> {
    const params = new URLSearchParams();
    if (select?.length) {
      params.set("$select", select.join(","));
    }
    const query = params.toString();
    return request<T>(
      `${BASE_URL}/${entitySet}(${id})${query ? `?${query}` : ""}`
    );
  },

  async create<T>(entitySet: string, data: Record<string, unknown>): Promise<T> {
    return request<T>(`${BASE_URL}/${entitySet}`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async update(
    entitySet: string,
    id: string,
    data: Record<string, unknown>
  ): Promise<void> {
    return request<void>(`${BASE_URL}/${entitySet}(${id})`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  async remove(entitySet: string, id: string): Promise<void> {
    return request<void>(`${BASE_URL}/${entitySet}(${id})`, {
      method: "DELETE",
    });
  },
};
