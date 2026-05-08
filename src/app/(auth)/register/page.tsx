import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your free Doconomic account.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
