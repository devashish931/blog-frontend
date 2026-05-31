"use client";

import { BackButton } from "@/components/backButton";
import { InputField } from "@/components/inputField";
import { Button } from "@/components/ui/button";
import { ROUTES, ValidationMessages } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { sendPasswordResetLinkService } from "@/services/auth.service";
import { ForgotPasswordInputs } from "@/types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const forgotPasswordValidationSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty({ error: ValidationMessages.EMAIL_REQUIRED })
    .pipe(z.email({ error: ValidationMessages.EMAIL_INVALID })),
});

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    reset,
  } = useForm<ForgotPasswordInputs>({
    resolver: zodResolver(forgotPasswordValidationSchema),
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: ForgotPasswordInputs) => {
    startTransition(async () => {
      try {
        await sendPasswordResetLinkService(data?.email);
        toast?.success("If You are registered user, Reset link has been sent.");
        reset();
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
            Forgot password?
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your email and we&apos;ll send you a reset link.
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            label="Email"
            placeholder="you@example.com"
            error={formErrors?.email?.message}
            {...register("email")}
          />

          <Button type="submit" disabled={isPending}>
            Send Reset Link
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Remembered it?{" "}
          <BackButton label="Back to login" href={ROUTES.auth.login} hideIcon />
        </p>
      </div>
    </div>
  );
}
