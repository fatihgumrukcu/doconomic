"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowLeft, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { fadeUp, stagger, scaleIn } from "@/lib/animations";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "./schemas";
import { ROUTES } from "@/constants/routes";

export function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [sentEmail, setSentEmail] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSentEmail(data.email);
    setIsSuccess(true);
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-sm">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          /* Success state */
          <motion.div
            key="success"
            variants={stagger(0.08)}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center text-center"
          >
            <motion.div
              variants={scaleIn}
              className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-success/20 bg-success/10"
            >
              <MailCheck className="h-10 w-10 text-success" />
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-2xl font-bold tracking-tight text-foreground">
              Check your email
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We&apos;ve sent a password reset link to{" "}
              <span className="font-medium text-foreground">{sentEmail}</span>.
              {" "}Check your inbox and follow the instructions.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 w-full space-y-3">
              <Button variant="brand" size="lg" className="w-full rounded-xl" asChild>
                <Link href={ROUTES.auth.login}>Back to login</Link>
              </Button>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline"
              >
                Didn&apos;t receive it? Try again
              </button>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-6 text-xs text-muted-foreground/60">
              Check your spam folder if you don&apos;t see the email within a few minutes.
            </motion.p>
          </motion.div>
        ) : (
          /* Form state */
          <motion.div
            key="form"
            variants={stagger(0.08)}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp} className="mb-8">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Reset your password
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Enter your email and we&apos;ll send you a secure reset link.
              </p>
            </motion.div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <motion.div variants={fadeUp}>
                <Input
                  {...register("email")}
                  type="email"
                  label="Email address"
                  placeholder="you@company.com"
                  leftIcon={<Mail />}
                  error={errors.email?.message}
                  autoComplete="email"
                  autoFocus
                />
              </motion.div>

              <motion.div variants={fadeUp}>
                <Button
                  type="submit"
                  variant="brand"
                  size="lg"
                  className="w-full rounded-xl"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Spinner size="sm" tone="white" />
                      Sending reset link...
                    </>
                  ) : (
                    "Send reset link →"
                  )}
                </Button>
              </motion.div>
            </form>

            <motion.div variants={fadeUp} className="mt-6">
              <Link
                href={ROUTES.auth.login}
                className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to login
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
