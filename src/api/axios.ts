import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

const config = { baseURL: "/api" };

export const publicApi = axios.create(config);
export const privateApi = axios.create(config);

type AuthRequest = InternalAxiosRequestConfig & {
  version?: number;
  retried?: boolean;
};

export const setupInterceptors = (
  auth: { token: string | null; version: number },
  refresh: () => Promise<void>,
  clearToken: () => void,
) => {
  const requestId = privateApi.interceptors.request.use((request: AuthRequest) => {
    const origin = window.location.origin;
    if (auth.token && new URL(privateApi.getUri(request), origin).origin === origin) {
      request.version = auth.version;
      request.headers.set("Authorization", `Bearer ${auth.token}`);
    }
    return request;
  });

  const responseId = privateApi.interceptors.response.use(undefined, async (error: AxiosError) => {
    const request: AuthRequest | undefined = error.config;
    if (error.response?.status !== 401 || !request || !auth.token) throw error;
    if (request.version !== auth.version) throw error;

    const current = request.headers.get("Authorization") === `Bearer ${auth.token}`;
    if (request.retried) {
      if (current) clearToken();
      throw error;
    }

    // A different request may have already refreshed this token.
    if (current) await refresh();
    if (!auth.token || request.version !== auth.version) throw error;
    request.retried = true;
    return privateApi.request(request);
  });

  return () => {
    privateApi.interceptors.request.eject(requestId);
    privateApi.interceptors.response.eject(responseId);
  };
};
