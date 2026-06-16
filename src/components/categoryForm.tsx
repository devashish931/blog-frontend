"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createCategory, updateCategory } from "@/services/category.service";
import { CategoryValidationMessages, ROUTES } from "@/lib/constants";
import { toast } from "sonner";
import { InputField } from "./inputField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { ICategoryInputs } from "@/types/category.types";
import { ApiError } from "@/lib/error";
import { TextareaField } from "./textareaField";

interface CategoryFormProps {
  action: "create" | "update";
  slug?: string;
  defaultValues?: { name: string; description: string };
}

const CategoryValidationSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty({ error: CategoryValidationMessages.NAME_REQUIRED })
    .min(3, { error: CategoryValidationMessages.NAME_TOO_SHORT }),
  description: z
    .string()
    .trim()
    .nonempty({ error: CategoryValidationMessages.DESCRIPTION_REQUIRED })
    .min(20, { error: CategoryValidationMessages.DESCRIPTION_TOO_SHORT }),
});

export default function CategoryForm({
  action,
  slug,
  defaultValues,
}: CategoryFormProps) {
  const {
    handleSubmit,
    register,
    formState: { errors: formErrors },
    control,
  } = useForm({
    defaultValues,
    resolver: zodResolver(CategoryValidationSchema),
  });
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const onSubmit = async (data: ICategoryInputs) => {
    startTransition(async () => {
      try {
        if (action === "create") {
          await createCategory(data);
          toast.success("Category created");
        } else if (action === "update" && slug) {
          await updateCategory(slug, data);
          toast.success("Category updated");
        }
        router.push(ROUTES.admin.categories.list);
      } catch (error) {
        if (error instanceof ApiError) {
          toast.error(error?.message);
        }
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <InputField
        placeholder="e.g. Technology"
        required
        type="text"
        label="Name"
        error={formErrors?.name?.message}
        {...register("name")}
      />

      <TextareaField
        placeholder="Write Category description"
        label="Description"
        required
        className="min-h-24"
        error={formErrors?.description?.message}
        maxLength={300}
        control={control}
        {...register("description")}
      />

      <Button type="submit" disabled={isPending} className="self-start">
        {isPending
          ? action === "create"
            ? "Creating..."
            : "Saving..."
          : action === "create"
            ? "Create Category"
            : "Save Changes"}
      </Button>
    </form>
  );
}
