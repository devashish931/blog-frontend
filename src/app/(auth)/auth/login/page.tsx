"use client";

import { InputField } from "@/components/inputField";
import { loginService } from "@/services/auth.service";
import { useAuth } from "@/store/auth.store";
import { LoginInputs } from "@/types/auth.types";
import Link from "next/link";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { localStore } from "@/lib/localStore";
import { COOKIE_KEYS, LOCAL_STORAGE_KEYS, USER_ROLES } from "@/lib/enums";
import { cookieStore } from "@/lib/cookieStore";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/error";
import { useTransition } from "react";
import { ROUTES, ValidationMessages } from "@/lib/constants";
import { PasswordField } from "@/components/passwordField";

const loginValidationSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty({ error: ValidationMessages.EMAIL_REQUIRED })
    .pipe(z.email({ error: ValidationMessages.EMAIL_INVALID })),
  password: z.string().min(1, { error: ValidationMessages.PASSWORD_REQUIRED }),
});

export default function LoginPage() {
  const { setAuthState } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
  } = useForm<LoginInputs>({
    resolver: zodResolver(loginValidationSchema),
  });
  const [isPending, startTransition] = useTransition();

  const router = useRouter();
  const searchParams = useSearchParams();

  const onSubmit = async (data: LoginInputs) => {
    startTransition(async () => {
      try {
        const response = await loginService(data);

        const { accessToken, refreshToken, ...user } = response?.data;
        setAuthState({
          isLoggedIn: true,
          user,
          token: accessToken,
          refreshToken,
        });

        cookieStore.setItem(COOKIE_KEYS.AUTH_TOKEN, accessToken);
        cookieStore.setItem(COOKIE_KEYS.REFRESH_TOKEN, refreshToken, 30 * 24);
        localStore.setItem(LOCAL_STORAGE_KEYS.USER_DATA, user);
        toast.success("Login successful!");
        const redirect =
          searchParams.get("redirect") ??
          (user.role === USER_ROLES.ADMIN
            ? ROUTES.admin.dashboard
            : ROUTES.my.dashboard);
        router.push(redirect);
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <div className="w-full max-w-md flex flex-col gap-6 px-4 py-6 border-2 border-gray-200 rounded-lg bg-white">
      <div className="flex flex-col gap-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground">Sign in to your account</p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={formErrors.email?.message}
          required
          {...register("email")}
        />

        <div className="flex flex-col gap-1.5">
          <PasswordField
            label="Password"
            placeholder="********"
            error={formErrors.password?.message}
            required
            {...register("password")}
          />
          <Link
            href={ROUTES.auth.forgotPassword}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline text-right"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" disabled={isPending}>
          {isPending ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href={ROUTES.auth.registration}
          className="text-foreground font-medium hover:underline underline-offset-4"
        >
          Register
        </Link>
      </p>
    </div>
  );
}
