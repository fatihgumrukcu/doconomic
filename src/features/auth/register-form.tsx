"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { fadeUp, stagger } from "@/lib/animations";
import { registerSchema, type RegisterFormValues } from "./schemas";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
  textColor: string;
} {
  if (!password) return { score: 0, label: "", color: "", textColor: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = [
    { label: "Weak", color: "bg-danger", textColor: "text-danger" },
    { label: "Fair", color: "bg-warning", textColor: "text-warning" },
    { label: "Good", color: "bg-sky", textColor: "text-sky" },
    { label: "Strong", color: "bg-success", textColor: "text-success" },
  ];
  return { score, ...levels[Math.max(0, score - 1)] };
}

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

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { terms: false },
  });

  const passwordValue = watch("password", "");
  const strength = getPasswordStrength(passwordValue);

  const onSubmit = async (_values: RegisterFormValues) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    router.push(ROUTES.dashboard);
  };

  return (
    <motion.div
      variants={stagger(0.06)}
      initial="hidden"
      animate="show"
      className="w-full max-w-sm"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Start with 5 free PDF operations per month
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
            {...register("name")}
            type="text"
            label="Full name"
            placeholder="Alex Johnson"
            leftIcon={<User />}
            error={errors.name?.message}
            autoComplete="name"
          />
        </motion.div>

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

        {/* Password with strength indicator */}
        <motion.div variants={fadeUp}>
          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="Min. 8 characters"
              leftIcon={<Lock />}
              error={errors.password?.message}
              autoComplete="new-password"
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

          {/* Strength bar */}
          {passwordValue && (
            <div className="mt-2 space-y-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-all duration-300",
                      i <= strength.score ? strength.color : "bg-secondary"
                    )}
                  />
                ))}
              </div>
              <p className={cn("text-xs font-medium", strength.textColor)}>
                {strength.label}
              </p>
            </div>
          )}
        </motion.div>

        <motion.div variants={fadeUp}>
          <div className="relative">
            <Input
              {...register("confirmPassword")}
              type={showConfirm ? "text" : "password"}
              label="Confirm password"
              placeholder="Repeat your password"
              leftIcon={<Lock />}
              error={errors.confirmPassword?.message}
              autoComplete="new-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-3 top-[2.15rem] text-muted-foreground transition-colors hover:text-foreground"
              tabIndex={-1}
              aria-label={showConfirm ? "Hide password" : "Show password"}
            >
              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>

        {/* Terms */}
        <motion.div variants={fadeUp}>
          <Controller
            name="terms"
            control={control}
            render={({ field }) => (
              <div className="space-y-1">
                <label className="flex cursor-pointer items-start gap-2.5 select-none">
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    id="terms"
                    className="mt-0.5"
                  />
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    I agree to the{" "}
                    <Link href="#" className="text-primary hover:underline">Terms of Service</Link>
                    {" "}and{" "}
                    <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
                  </span>
                </label>
                {errors.terms && (
                  <p className="pl-6 text-xs text-destructive">{errors.terms.message}</p>
                )}
              </div>
            )}
          />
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
                Creating account...
              </>
            ) : (
              "Create account →"
            )}
          </Button>
        </motion.div>
      </form>

      {/* Login link */}
      <motion.p variants={fadeUp} className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={ROUTES.auth.login}
          className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
        >
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  );
}
