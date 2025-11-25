// src/api/client.ts
import axios from "axios";

export const apiClient = axios.create({
  // 강의에서 준 baseURL이 있다면 여기 교체
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "https://example.com",
  timeout: 5000,
});

// 필요하면 여기서 공통 헤더, 토큰, 에러 처리 등 설정 가능
// apiClient.interceptors.request.use(...)
// apiClient.interceptors.response.use(...)
