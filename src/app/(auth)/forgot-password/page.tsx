import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Reset your Doconomic account password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
