"use client";

import { ImageUpload } from "@/components/imageUpload";
import { InputField } from "@/components/inputField";
import { Button } from "@/components/ui/button";
import { ValidationMessages, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { updateMyProfile } from "@/services/user.service";
import { UploadResult } from "@/services/upload.service";
import { ProfileUpdateInputs } from "@/types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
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
  defaultValues: Pick<ProfileUpdateInputs, "name" | "username">;
  email: string;
  avatar?: string;
}

export default function ProfileEditForm({
  defaultValues,
  email,
  avatar,
}: ProfileEditFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [avatarUpload, setAvatarUpload] = useState<UploadResult | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<Pick<ProfileUpdateInputs, "name" | "username">>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const nameValue = watch("name");

  const onSubmit = (data: Pick<ProfileUpdateInputs, "name" | "username">) => {
    startTransition(async () => {
      try {
        await updateMyProfile({
          ...data,
          ...(avatarUpload && {
            avatar: avatarUpload,
          }),
        });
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
      <div className="flex flex-col items-center gap-2">
        <ImageUpload
          type="avatar"
          value={avatarUpload?.url ?? avatar}
          name={nameValue || defaultValues.name}
          onChange={setAvatarUpload}
          disabled={isPending}
        />
        <p className="text-xs text-muted-foreground">Click to change avatar</p>
      </div>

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
        <InputField label="Email" type="email" defaultValue={email} disabled />
        <p className="text-xs text-muted-foreground">
          Email cannot be changed.
        </p>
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
