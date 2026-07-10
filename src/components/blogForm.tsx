"use client";

import { ImageUpload } from "@/components/imageUpload";
import { InputField } from "@/components/inputField";
import { TextareaField } from "@/components/textareaField";
import { Button } from "@/components/ui/button";
import { BlogValidationMessages, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { UploadResult } from "@/services/upload.service";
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
import pick from "lodash/pick";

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
  description: z
    .string()
    .nonempty({ error: BlogValidationMessages.DESCRIPTION_REQUIRED })
    .min(20, { error: BlogValidationMessages.DESCRIPTION_TOO_SHORT }),
  content: z
    .string()
    .nonempty({ error: BlogValidationMessages.CONTENT_REQUIRED })
    .min(20, { error: BlogValidationMessages.CONTENT_TOO_SHORT }),
  category: z
    .string()
    .nonempty({ error: BlogValidationMessages.CATEGORY_REQUIRED }),
});

type BlogFormFields = Pick<
  BlogInputs,
  "title" | "description" | "content" | "category"
>;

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
  } = useForm<BlogFormFields>({
    resolver: zodResolver(BlogValidationSchema),
    ...(action === "update" && values ? { defaultValues: values } : {}),
  });
  const [isPending, startTransition] = useTransition();
  const [categories, setCategories] = useState([]);
  const [coverUpload, setCoverUpload] = useState<UploadResult | null>(
    values?.coverImage ?? null,
  );

  const coverImageValue =
    coverUpload?.url ??
    (action === "update" ? values?.coverImage?.url : undefined);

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

  const onSubmit = (data: BlogFormFields) => {
    startTransition(async () => {
      try {
        let response;
        const payload: BlogInputs = {
          ...data,
          ...(coverUpload && {
            coverImage: pick(coverUpload, [
              "url",
              "publicId",
              "width",
              "height",
            ]),
          }),
        };
        console.log("payload", payload);

        if (action === "create") {
          response = await createMyBlog(payload);
        } else {
          if (!slugProp) {
            toast.error("Blog slug isn't provided");
            return;
          }
          response = await updateMyBlog(slugProp, payload);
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
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium">Cover Image</label>
        <ImageUpload
          type="blog"
          value={coverImageValue}
          onChange={setCoverUpload}
          disabled={isPending}
          DialogContentClassName="w-2xl max-w-full!"
        />
      </div>

      <InputField
        type="text"
        placeholder="Post title"
        label="Title"
        required
        error={formErrors?.title?.message}
        {...register("title")}
      />

      <SelectField<BlogFormFields>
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
        placeholder="Write post description"
        label="Description"
        required
        className="min-h-24"
        error={formErrors?.description?.message}
        maxLength={300}
        control={control}
        {...register("description")}
      />

      <TextareaField
        placeholder="Write your post..."
        label="Content"
        required
        className="min-h-48"
        error={formErrors?.content?.message}
        control={control}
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
