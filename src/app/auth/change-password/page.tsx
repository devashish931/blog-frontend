"use client";

import { PasswordField } from "@/components/passwordField";
import { Button } from "@/components/ui/button";
import { ROUTES, ValidationMessages } from "@/lib/constants";
import { cookieStore } from "@/lib/cookieStore";
import { COOKIE_KEYS } from "@/lib/enums";
import { ApiError } from "@/lib/error";
import { passwordChangeService } from "@/services/user.service";

import { useAuth } from "@/store/auth.store";
import { PasswordChangeInputs } from "@/types/auth.type";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const passwordChangeValidationSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, { error: ValidationMessages.CURRENT_PASSWORD_REQUIRED }),
    newPassword: z
      .string()
      .nonempty({ error: ValidationMessages.PASSWORD_REQUIRED })
      .min(8, { error: ValidationMessages.PASSWORD_TOO_SHORT })
      .regex(/[A-Z]/, {
        error: ValidationMessages.PASSWORD_NO_UPPERCASE_LETTER,
      })
      .regex(/[a-z]/, {
        error: ValidationMessages.PASSWORD_NO_LOWERCASE_LETTER,
      })
      .regex(/[0-9]/, { error: ValidationMessages.PASSWORD_NO_NUMBER })
      .regex(/[^a-zA-Z0-9]/, {
        error: ValidationMessages.PASSWORD_NO_SPECIAL_LETTER,
      })
      .max(32, { error: ValidationMessages.PASSWORD_TOO_LONG }),
    confirmNewPassword: z
      .string()
      .nonempty({ error: ValidationMessages.CONFIRM_NEW_PASSWORD_REQUIRED }),
  })
  .refine(
    ({ newPassword, confirmNewPassword }) => newPassword === confirmNewPassword,
    {
      error: ValidationMessages.CONFIRM_NEW_PASSWORD_MISMATCH,
      path: ["confirmNewPassword"],
    },
  );

export default function PasswordChangePage() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { setToken } = useAuth();
  const {
    handleSubmit,
    register,
    formState: { errors: formErrors },
  } = useForm<PasswordChangeInputs>({
    resolver: zodResolver(passwordChangeValidationSchema),
  });

  const onSubmit = async (data: PasswordChangeInputs) => {
    startTransition(async () => {
      try {
        const response = await passwordChangeService(data);

        const { token } = response?.data;
        setToken(token);
        cookieStore.setItem(COOKIE_KEYS.Auth_TOKEN, token);
        toast.success("Password changed successfully");
        const redirect = ROUTES.MY_DASHBOARD;
        router.push(redirect);
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm flex flex-col gap-6">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Change Password</h1>
          <p className="text-sm text-muted-foreground">
            Update your account password.
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <PasswordField
            label="Current Password"
            placeholder="********"
            error={formErrors?.currentPassword?.message}
            minLength={8}
            maxLength={32}
            required
            {...register("currentPassword")}
          />

          <PasswordField
            label="New Password"
            placeholder="********"
            error={formErrors?.newPassword?.message}
            minLength={8}
            maxLength={32}
            required
            {...register("newPassword")}
          />

          <PasswordField
            label="Confirm New Password"
            placeholder="********"
            error={formErrors?.confirmNewPassword?.message}
            minLength={8}
            maxLength={32}
            required
            {...register("confirmNewPassword")}
          />

          <Button
            type="submit"
            disabled={Object.values(formErrors)?.length > 0 || isPending}
          >
            Update Password
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          <Link
            href={ROUTES.MY_PROFILE}
            className="text-foreground font-medium hover:underline underline-offset-4"
          >
            ← Back to profile
          </Link>
        </p>
      </div>
    </div>
  );
}
