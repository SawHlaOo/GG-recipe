import type { categoryType, favouriteType, recipeType, userType } from "../types";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api").replace(/\/+$/, "");

type Primitive = string | number | boolean | null;
type QueryParamValue = Primitive | Primitive[] | undefined;

type JsonObject = { [key: string]: QueryParamValue | JsonObject | JsonObject[] };

type RequestOptions<TBody = unknown> = Omit<RequestInit, "method" | "body" | "headers"> & {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: TBody;
  params?: Record<string, QueryParamValue>;
  headers?: Record<string, string>;
};

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

const buildQueryString = (params?: Record<string, QueryParamValue>) => {
  if (!params) {
    return "";
  }

  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== undefined && item !== null) {
          searchParams.append(key, String(item));
        }
      });
      return;
    }

    searchParams.set(key, String(value));
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
};

const resolveRequestUrl = (path: string, params?: Record<string, QueryParamValue>) => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}${buildQueryString(params)}`;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, params, headers, ...rest } = options;
  const url = resolveRequestUrl(path, params);

  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const shouldSendJson = body !== undefined && body !== null && !isFormData && typeof body !== "string";

  const requestHeaders: Record<string, string> = {
    ...(headers ?? {}),
  };

  if (shouldSendJson && !requestHeaders["Content-Type"]) {
    requestHeaders["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    ...rest,
    method,
    body: shouldSendJson ? JSON.stringify(body) : body ? String(body) : undefined,
    headers: requestHeaders,
    credentials: rest.credentials ?? "include",
  });

  const contentType = response.headers.get("content-type") ?? "";
  const isJsonResponse = contentType.includes("application/json");
  const payload = isJsonResponse ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" && payload !== null && "message" in payload
        ? String((payload as { message?: string }).message)
        : "Request failed";

    throw new ApiError(message, response.status, payload);
  }

  return payload as T;
}

export const apiClient = {
  get: <T>(path: string, params?: Record<string, QueryParamValue>, init?: Omit<RequestOptions, "method" | "body" | "params">) =>
    request<T>(path, { ...init, method: "GET", params }),
    
  post: <T>(path: string, body?: unknown, init?: Omit<RequestOptions, "method" | "body" | "params">) =>
    request<T>(path, { ...init, method: "POST", body }),

  put: <T>(path: string, body?: unknown, init?: Omit<RequestOptions, "method" | "body" | "params">) =>
    request<T>(path, { ...init, method: "PUT", body }),

  patch: <T>(path: string, body?: unknown, init?: Omit<RequestOptions, "method" | "body" | "params">) =>
    request<T>(path, { ...init, method: "PATCH", body }),

  delete: <T>(path: string, init?: Omit<RequestOptions, "method" | "body" | "params">) =>
    request<T>(path, { ...init, method: "DELETE" }),
};

export const authApi = {
  register: (payload: Omit<userType, "id" | "role"> & { password: string }) =>
    apiClient.post<{ user: userType; token: string }>("/auth/register", payload),

  login: (payload: { email: string; password: string }) =>
    apiClient.post<{ user: userType; token: string }>("/auth/login", payload),

  logout: () => apiClient.post<{ success: boolean }>("/auth/logout"),
};

export const recipeApi = {
  list: (params?: Record<string, QueryParamValue>) => apiClient.get<recipeType[]>("/recipes", params),
  getById: (id: string) => apiClient.get<recipeType>(`/recipes/${id}`),
  create: (payload: Partial<recipeType>) => apiClient.post<recipeType>("/recipes", payload),
  update: (id: string, payload: Partial<recipeType>) => apiClient.put<recipeType>(`/recipes/${id}`, payload),
  remove: (id: string) => apiClient.delete<{ success: boolean }>(`/recipes/${id}`),
};

export const categoryApi = {
  list: (params?: Record<string, QueryParamValue>) => apiClient.get<categoryType[]>("/categories", params),
  getById: (id: string) => apiClient.get<categoryType>(`/categories/${id}`),
  create: (payload: Partial<categoryType>) => apiClient.post<categoryType>("/categories", payload),
  update: (id: string, payload: Partial<categoryType>) => apiClient.put<categoryType>(`/categories/${id}`, payload),
  remove: (id: string) => apiClient.delete<{ success: boolean }>(`/categories/${id}`),
};

export const favoriteApi = {
  list: (userId: string) => apiClient.get<favouriteType[]>(`/users/${userId}/favorites`),
  add: (userId: string, recipeId: string) => apiClient.post<favouriteType>(`/users/${userId}/favorites`, { recipeId }),
  remove: (userId: string, recipeId: string) => apiClient.delete<{ success: boolean }>(`/users/${userId}/favorites/${recipeId}`),
};

export default apiClient;
