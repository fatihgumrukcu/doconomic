import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Doconomic account.",
};

export default function LoginPage() {
  return <LoginForm />;
}
