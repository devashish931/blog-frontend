"use client";

import { InputField } from "@/components/inputField";
import { TextareaField } from "@/components/textareaField";
import { Button } from "@/components/ui/button";
import { BlogValidationMessages, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { createMyBlog, updateMyBlog } from "@/services/blogs.service";
import { BlogInputs } from "@/types/blog.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { SelectField } from "./selectField";
import { getCategories } from "@/services/category.service";

type FormAction = "create" | "update";

const texts: Record<FormAction, Record<string, string>> = {
  create: {
    successMessage: "Blog created successfully",
    submitLabel: "Create",
  },
  update: {
    successMessage: "Blog updated successfully",
    submitLabel: "Update",
  },
};

const BlogValidationSchema = z.object({
  title: z
    .string()
    .nonempty({
      error: BlogValidationMessages.TITLE_REQUIRED,
    })
    .min(8, { error: BlogValidationMessages.TITLE_TOO_SHORT }),
  content: z
    .string()
    .nonempty({ error: BlogValidationMessages.CONTENT_REQUIRED })
    .min(20, { error: BlogValidationMessages.CONTENT_TOO_SHORT }),
  category: z
    .string()
    .nonempty({ error: BlogValidationMessages.CATEGORY_REQUIRED }),
});

interface BlogFormProps {
  action: FormAction;
  values?: BlogInputs;
  slug?: string;
}

export default function BlogForm({
  action = "create",
  values,
  slug: slugProp,
}: BlogFormProps) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors: formErrors },
  } = useForm<BlogInputs>({
    resolver: zodResolver(BlogValidationSchema),
    ...(action === "update" && values ? { defaultValues: values } : {}),
  });
  const [isPending, startTransition] = useTransition();
  const [categories, setCategories] = useState([]);

  const categoryOptions = useMemo(() => {
    return categories?.map(({ name, slug }) => ({ value: slug, label: name }));
  }, [categories]);

  const fetchCategories = useCallback(async (searchValue: string) => {
    try {
      const { categories } = await getCategories({
        search: searchValue,
        limit: 100,
      });
      setCategories(categories || []);
    } catch (error) {
      console.error("Error while fetching categories", error);
    }
  }, []);

  useEffect(() => {
    (async () => fetchCategories(""))();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (data: BlogInputs) => {
    startTransition(async () => {
      try {
        let response;

        if (action === "create") {
          response = await createMyBlog(data);
        } else {
          if (!slugProp) {
            toast.error("Blog slug isn't provided");
            return;
          } else {
            response = await updateMyBlog(slugProp, data);
          }
        }
        toast.success(texts[action].successMessage);
        const _slug = response?.data?.slug;
        if (_slug) router.push(ROUTES.my.blogs.detail(_slug));
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
      <InputField
        type="text"
        placeholder="Post title"
        label="Title"
        required
        error={formErrors?.title?.message}
        {...register("title")}
      />

      <SelectField<BlogInputs>
        label="Category"
        required
        error={formErrors?.category?.message}
        options={categoryOptions}
        searchable
        onSearchChange={fetchCategories}
        control={control}
        {...register("category")}
      />

      <TextareaField
        placeholder="Write your post..."
        label="Content"
        required
        className="min-h-48"
        error={formErrors?.content?.message}
        {...register("content")}
      />

      <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
        <Button
          type="button"
          variant="outline"
          onClick={router.back}
          disabled={Object?.values(formErrors)?.length > 0 || isPending}
        >
          Cancel
        </Button>
        <Button type="submit">{texts[action].submitLabel}</Button>
      </div>
    </form>
  );
}
