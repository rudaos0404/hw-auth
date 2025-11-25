// src/pages/SignupPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Title from "../components/common/Title";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { SignupForm } from "../models/auth";
import { authApi } from "../api/auth";

interface FormError {
  email?: string;
  password?: string;
  passwordConfirm?: string;
  name?: string;
  global?: string;
}

const SignupPage: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<SignupForm>({
    email: "",
    password: "",
    passwordConfirm: "",
    name: "",
  });

  const [errors, setErrors] = useState<FormError>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // 간단한 프론트 유효성 검사
  const validate = (): FormError => {
    const newErrors: FormError = {};

    if (!form.email.trim()) {
      newErrors.email = "이메일을 입력해주세요.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "이메일 형식이 올바르지 않습니다.";
    }

    if (!form.name.trim()) {
      newErrors.name = "이름을 입력해주세요.";
    }

    if (!form.password) {
      newErrors.password = "비밀번호를 입력해주세요.";
    } else if (form.password.length < 8) {
      newErrors.password = "비밀번호는 최소 8자 이상이어야 합니다.";
    }

    if (!form.passwordConfirm) {
      newErrors.passwordConfirm = "비밀번호 확인을 입력해주세요.";
    } else if (form.password !== form.passwordConfirm) {
      newErrors.passwordConfirm = "비밀번호가 일치하지 않습니다.";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await authApi.signup({
        email: form.email,
        password: form.password,
        name: form.name,
      });

      alert("회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.");
      navigate("/login");
    } catch (error: any) {
      // 강의에서 정해준 에러 포맷 있으면 거기에 맞게 수정
      setErrors((prev) => ({
        ...prev,
        global: error?.response?.data?.message ?? "회원가입에 실패했습니다.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto" }}>
      <Title size="lg">회원가입</Title>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Input
            label="이메일"
            name="email"
            type="email"
            placeholder="example@email.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />

          <Input
            label="이름"
            name="name"
            placeholder="이름을 입력하세요"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            label="비밀번호"
            name="password"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          <Input
            label="비밀번호 확인"
            name="passwordConfirm"
            type="password"
            placeholder="비밀번호를 한 번 더 입력하세요"
            value={form.passwordConfirm}
            onChange={handleChange}
            error={errors.passwordConfirm}
          />

          {errors.global && (
            <p style={{ color: "#dc2626", fontSize: 13 }}>{errors.global}</p>
          )}

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting ? "회원가입 중..." : "회원가입"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SignupPage;
