import axios from "axios";
import { QueryClient } from "@tanstack/react-query";

export const restClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000",
  timeout: 10_000,
});

restClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("acme_admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 2 },
  },
});
