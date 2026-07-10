"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createCategory, updateCategory } from "@/services/category.service";
import {
  CATEGORY_COLOR_MAP,
  CATEGORY_COLORS,
  CategoryValidationMessages,
  ROUTES,
} from "@/lib/constants";
import { toast } from "sonner";
import { InputField } from "./inputField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { ICategoryInputs } from "@/types/category.types";
import { ApiError } from "@/lib/error";
import { TextareaField } from "./textareaField";
import { cn } from "@/lib/utils";

interface CategoryFormProps {
  action: "create" | "update";
  slug?: string;
  defaultValues?: { name: string; description: string; color: string };
}

const CategoryValidationSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty({ error: CategoryValidationMessages.NAME_REQUIRED })
    .min(3, { error: CategoryValidationMessages.NAME_TOO_SHORT }),
  color: z.enum(CATEGORY_COLORS, {
    error: CategoryValidationMessages.COLOR_REQUIRED,
  }),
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
    setValue,
    watch,
  } = useForm({
    defaultValues,
    resolver: zodResolver(CategoryValidationSchema),
  });
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  // eslint-disable-next-line react-hooks/incompatible-library
  const colorValue = watch("color");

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
        className={cn(
          colorValue
            ? [
                CATEGORY_COLOR_MAP[colorValue].background,
                CATEGORY_COLOR_MAP[colorValue].text,
              ]
            : "",
        )}
        {...register("name")}
      />

      <InputField
        placeholder="color"
        required
        type="color"
        label="Color"
        error={formErrors?.color?.message}
        {...register("color")}
        InputCustom={({}) => (
          <div className="flex gap-1">
            {CATEGORY_COLORS.map((color) => (
              <div
                key={color}
                className={cn(
                  "rounded-full border-2 border-transparent p-0.5",
                  {
                    "border-gray-800": colorValue === color,
                  },
                )}
              >
                <div
                  onClick={() => {
                    setValue("color", color, { shouldValidate: true });
                  }}
                  className={cn(
                    `w-5.5 h-5.5 rounded-full cursor-pointer ${CATEGORY_COLOR_MAP[color].inputBackground}`,
                  )}
                />
              </div>
            ))}
          </div>
        )}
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
