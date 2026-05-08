"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { fadeUp, stagger } from "@/lib/animations";
import { loginSchema, type LoginFormValues } from "./schemas";
import { ROUTES } from "@/constants/routes";

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  });

  const onSubmit = async (_values: LoginFormValues) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    router.push(ROUTES.dashboard);
  };

  return (
    <motion.div
      variants={stagger(0.07)}
      initial="hidden"
      animate="show"
      className="w-full max-w-sm"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Sign in to your Doconomic account
        </p>
      </motion.div>

      {/* Social login */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-secondary/30 text-sm font-medium text-foreground transition-all hover:bg-secondary/60 hover:border-border/80 active:scale-[0.98]"
        >
          <GoogleIcon />
          Google
        </button>
        <button
          type="button"
          className="flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-secondary/30 text-sm font-medium text-foreground transition-all hover:bg-secondary/60 hover:border-border/80 active:scale-[0.98]"
        >
          <Github className="h-4 w-4" />
          GitHub
        </button>
      </motion.div>

      {/* Divider */}
      <motion.div variants={fadeUp} className="my-6 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground/60">or continue with email</span>
        <Separator className="flex-1" />
      </motion.div>

      {/* Form */}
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
          />
        </motion.div>

        <motion.div variants={fadeUp}>
          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="••••••••"
              leftIcon={<Lock />}
              error={errors.password?.message}
              autoComplete="current-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-[2.15rem] text-muted-foreground transition-colors hover:text-foreground"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>

        {/* Remember me + Forgot */}
        <motion.div variants={fadeUp} className="flex items-center justify-between">
          <Controller
            name="rememberMe"
            control={control}
            render={({ field }) => (
              <label className="flex cursor-pointer items-center gap-2 select-none">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  id="remember-me"
                />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
            )}
          />
          <Link
            href={ROUTES.auth.forgotPassword}
            className="text-sm text-primary transition-colors hover:text-primary/80 hover:underline"
          >
            Forgot password?
          </Link>
        </motion.div>

        {/* Submit */}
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
                Signing in...
              </>
            ) : (
              "Continue →"
            )}
          </Button>
        </motion.div>
      </form>

      {/* Sign up link */}
      <motion.p variants={fadeUp} className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href={ROUTES.auth.register}
          className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
        >
          Create one free
        </Link>
      </motion.p>
    </motion.div>
  );
}
