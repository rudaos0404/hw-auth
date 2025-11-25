// src/models/auth.ts

// 화면에서 사용하는 회원가입 폼 상태
export interface SignupForm {
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
}

// 실제 API로 보내는 요청 데이터
export interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

// 서버에서 돌아오는 응답 데이터 예시
export interface SignupResponse {
  id: number;
  email: string;
  name: string;
  createdAt: string;
}
