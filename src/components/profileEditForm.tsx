"use client";

import { InputField } from "@/components/inputField";
import { Button } from "@/components/ui/button";
import { ValidationMessages, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { updateMyProfile } from "@/services/user.service";
import { ProfileUpdateInputs } from "@/types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const schema = z.object({
  name: z
    .string()
    .nonempty({ error: ValidationMessages.NAME_REQUIRED })
    .min(3, { error: ValidationMessages.NAME_TOO_SHORT })
    .max(32, { error: ValidationMessages.NAME_TOO_LONG }),
  username: z
    .string()
    .nonempty({ error: ValidationMessages.USERNAME_REQUIRED })
    .min(3, { error: ValidationMessages.USERNAME_TOO_SHORT })
    .max(32, { error: ValidationMessages.USERNAME_TOO_LONG }),
});

interface ProfileEditFormProps {
  defaultValues: ProfileUpdateInputs;
  email: string;
}

export default function ProfileEditForm({
  defaultValues,
  email,
}: ProfileEditFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileUpdateInputs>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const onSubmit = (data: ProfileUpdateInputs) => {
    startTransition(async () => {
      try {
        await updateMyProfile(data);
        toast.success("Profile updated successfully");
        router.push(ROUTES.my.profile.root);
        router.refresh();
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
      <InputField
        label="Name"
        type="text"
        required
        error={errors.name?.message}
        {...register("name")}
      />

      <InputField
        label="Username"
        type="text"
        required
        error={errors.username?.message}
        {...register("username")}
      />

      <div className="flex flex-col gap-1.5">
        <InputField
          label="Email"
          type="email"
          defaultValue={email}
          disabled
        />
        <p className="text-xs text-muted-foreground">Email cannot be changed.</p>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push(ROUTES.my.profile.root)}
          disabled={isPending}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
