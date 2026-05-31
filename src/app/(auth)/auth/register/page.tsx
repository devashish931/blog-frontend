"use client";

import { InputField } from "@/components/inputField";
import { PasswordField } from "@/components/passwordField";
import { Button } from "@/components/ui/button";
import { ROUTES, ValidationMessages, Validations } from "@/lib/constants";
import { ApiError } from "@/lib/error";

import {
  getRegistrationOTPService,
  registrationService,
} from "@/services/auth.service";
import { RegisterInputs } from "@/types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const registrationValidationSchema = z
  .object({
    name: z
      .string()
      .nonempty({ error: ValidationMessages.NAME_REQUIRED })
      .min(3, { error: ValidationMessages.NAME_TOO_SHORT })
      .max(50, { error: ValidationMessages.NAME_TOO_LONG }),
    username: z
      .string()
      .nonempty({ error: ValidationMessages.USERNAME_REQUIRED })
      .min(3, { error: ValidationMessages.USERNAME_TOO_SHORT })
      .max(50, { error: ValidationMessages.USERNAME_TOO_LONG }),
    email: z
      .string()
      .trim()
      .nonempty({ error: ValidationMessages.EMAIL_REQUIRED })
      .pipe(z.email({ error: ValidationMessages.EMAIL_INVALID })),
    otp: z
      .string()
      .nonempty({ error: ValidationMessages.OTP_REQUIRED })
      .length(4, { error: ValidationMessages.OTP_INCORRECT_LENGTH }),
    password: Validations.password,
    confirmPassword: z
      .string()
      .nonempty({ error: ValidationMessages.CONFIRM_PASSWORD_REQUIRED }),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    error: ValidationMessages.PASSWORD_MISMATCH,
    path: ["confirmPassword"],
  });

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors: formErrors },
  } = useForm<RegisterInputs>({
    resolver: zodResolver(registrationValidationSchema),
  });

  const [isOTPPending, startOTPTransition] = useTransition();
  const [isRegisterPending, startRegisterTransition] = useTransition();
  const [otpCooldown, setOtpCooldown] = useState(0);
  const [otpSent, setOtpSent] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const timer = setTimeout(() => setOtpCooldown((c: number) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [otpCooldown]);

  const onSubmit = (data: RegisterInputs) => {
    startRegisterTransition(async () => {
      try {
        const response = await registrationService(data);
        if (response?.success) {
          toast.success("User registered successfully");
          router.push(ROUTES.auth.login);
        }
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  const getOTP = async () => {
    startOTPTransition(async () => {
      try {
        const email = getValues("email");
        if (!email) {
          toast.error("Please enter a valid email to receive OTP");
          return;
        } else {
          const response = await getRegistrationOTPService(email);
          if (response?.success) {
            toast.success("OTP sent to your email!");
            setOtpSent(true);
            setOtpCooldown(60);
          } else {
            toast.error(
              response?.message || "Failed to send OTP. Please try again.",
            );
          }
        }
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm flex flex-col gap-6">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="text-2xl font-bold tracking-tight">
            Create an account
          </h1>
          <p className="text-sm text-muted-foreground">
            Start writing and sharing today
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            label="Name"
            type="text"
            placeholder="Your name"
            error={formErrors?.name?.message}
            required
            {...register("name")}
          />

          <InputField
            label="Username"
            type="text"
            placeholder="Your username"
            error={formErrors?.username?.message}
            required
            {...register("username")}
          />

          <div className="flex flex-col gap-1.5 items-end">
            <InputField
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={formErrors?.email?.message}
              required
              {...register("email")}
            />
            <Button
              type="button"
              onClick={getOTP}
              size="sm"
              className="w-fit"
              variant="outline"
              disabled={
                !!formErrors.email?.message || isOTPPending || otpCooldown > 0
              }
            >
              {isOTPPending
                ? "Sending…"
                : otpCooldown > 0
                  ? `Resend in ${otpCooldown}s`
                  : otpSent
                    ? "Resend OTP"
                    : "Get OTP"}
            </Button>
          </div>

          <InputField
            label="OTP"
            type="string"
            placeholder="1234"
            minLength={4}
            maxLength={4}
            error={formErrors?.otp?.message}
            required
            {...register("otp")}
          />

          <PasswordField
            label="Password"
            placeholder="********"
            error={formErrors?.password?.message}
            minLength={8}
            maxLength={32}
            required
            {...register("password")}
          />

          <PasswordField
            label="Confirm Password"
            placeholder="********"
            error={formErrors?.confirmPassword?.message}
            required
            {...register("confirmPassword")}
          />

          <Button type="submit" disabled={isRegisterPending}>
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href={ROUTES.auth.login}
            className="text-foreground font-medium hover:underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
