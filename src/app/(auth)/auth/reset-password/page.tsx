"use client";

import { BackButton } from "@/components/backButton";
import { PasswordField } from "@/components/passwordField";
import { Button } from "@/components/ui/button";
import { ROUTES, ValidationMessages, Validations } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { resetPasswordService } from "@/services/auth.service";
import { ResetPasswordInputs } from "@/types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const resetPasswordValidationSchema = z
  .object({
    newPassword: Validations.password,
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

export default function ResetPasswordPage() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const {
    handleSubmit,
    register,
    formState: { errors: formErrors },
  } = useForm<ResetPasswordInputs>({
    resolver: zodResolver(resetPasswordValidationSchema),
  });

  const onSubmit = (data: ResetPasswordInputs) => {
    if (!token) {
      toast.error("Invalid or missing reset token.");
      return;
    }

    startTransition(async () => {
      try {
        await resetPasswordService({ ...data, token });
        toast.success("Password reset successfully. Please log in.");
        router.push(ROUTES.auth.login);
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm flex flex-col gap-6">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Reset Password</h1>
          <p className="text-sm text-muted-foreground">
            Enter your new password below.
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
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

          <Button type="submit" disabled={isPending || !token}>
            Reset Password
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          <BackButton label="Back to login" href={ROUTES.auth.login} hideIcon />
        </p>
      </div>
    </div>
  );
}
