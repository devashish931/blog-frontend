"use client";

import { ImageUpload } from "@/components/imageUpload";
import { MarkdownEditor } from "@/components/markdownEditor";
import { TextareaField } from "@/components/textareaField";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { BackButton } from "@/components/backButton";
import { PublishButton } from "@/components/publishButton";
import { BlogValidationMessages, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { UploadResult } from "@/services/upload.service";
import {
  createMyBlog,
  publishMyBlog,
  unpublishMyBlog,
  updateMyBlog,
} from "@/services/blogs.service";
import { BLOG_STATUS, BlogInputs } from "@/types/blog.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { InputField } from "./inputField";
import { SelectField } from "./selectField";
import { getCategories } from "@/services/category.service";
import pick from "lodash/pick";
import { X } from "lucide-react";

type FormAction = "create" | "update";

const texts: Record<FormAction, Record<string, string>> = {
  create: {
    successMessage: "Blog saved as draft",
  },
  update: {
    successMessage: "Blog updated successfully",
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
  tags: z
    .array(z.string())
    .nonempty({ error: BlogValidationMessages.TAGS_REQUIRED }),
});

type BlogFormFields = Pick<
  BlogInputs,
  "title" | "description" | "content" | "category" | "tags"
>;

interface BlogFormProps {
  action: FormAction;
  values?: BlogInputs;
  slug?: string;
  status?: BLOG_STATUS;
}

export default function BlogForm({
  action = "create",
  values,
  slug: slugProp,
  status,
}: BlogFormProps) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors: formErrors },
    setValue,
    watch,
  } = useForm<BlogFormFields>({
    resolver: zodResolver(BlogValidationSchema),
    ...(action === "update" && values
      ? { defaultValues: values }
      : { defaultValues: { tags: [] } }),
  });
  const [isPending, startTransition] = useTransition();
  const [categories, setCategories] = useState([]);
  const [coverUpload, setCoverUpload] = useState<UploadResult | null>(
    values?.coverImage ?? null,
  );
  const [tagInput, setTagInput] = useState("");

  // eslint-disable-next-line react-hooks/incompatible-library
  const tagsValue = watch("tags") || [];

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

  const addTag = () => {
    const value = tagInput.trim();
    setTagInput("");

    if (!value || tagsValue.includes(value)) return;
    setValue("tags", [...tagsValue, value]);
  };

  const removeTag = (tag: string) => {
    setValue(
      "tags",
      tagsValue.filter((existing) => existing !== tag),
    );
  };

  const persist = async (data: BlogFormFields) => {
    const payload: BlogInputs = {
      ...data,
      ...(coverUpload && {
        coverImage: pick(coverUpload, ["url", "publicId", "width", "height"]),
      }),
    };

    if (action === "create") {
      return createMyBlog(payload);
    }

    if (!slugProp) {
      toast.error("Blog slug isn't provided");
      return null;
    }
    return updateMyBlog(slugProp, payload);
  };

  const onSaveDraft = (data: BlogFormFields) => {
    startTransition(async () => {
      try {
        const response = await persist(data);
        if (!response) return;
        toast.success(texts[action].successMessage);
        const _slug = response?.data?.slug ?? slugProp;
        if (_slug) router.push(ROUTES.my.blogs.detail(_slug));
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  const isPublished = status === BLOG_STATUS.PUBLISHED;

  const onPublishToggle = () => {
    startTransition(async () => {
      try {
        if (!slugProp) {
          toast.error("Blog slug isn't provided");
          return;
        }
        if (isPublished) {
          await unpublishMyBlog(slugProp);
          toast.success("Blog unpublished");
        } else {
          await publishMyBlog(slugProp);
          toast.success("Blog published successfully");
        }
        router.refresh();
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <BackButton label="My Blogs" href={ROUTES.my.blogs.list} />

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="default"
            disabled={isPending}
            onClick={handleSubmit(onSaveDraft)}
          >
            {action === "create" ? "Save draft" : "Update"}
          </Button>
          {action === "update" && (
            <PublishButton
              variant="outline"
              isPublished={isPublished}
              disabled={isPending}
              onClick={onPublishToggle}
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8 flex flex-col gap-4 order-2 lg:order-1">
          <div className="flex flex-col gap-1.5">
            <input
              id="title"
              placeholder="Article title"
              aria-invalid={!!formErrors.title}
              className="w-full border-0 border-b border-border pb-4 text-4xl font-extrabold tracking-tight text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-0"
              {...register("title")}
            />
            {formErrors.title && (
              <FieldError>{formErrors.title.message}</FieldError>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Controller
              control={control}
              name="content"
              render={({ field }) => (
                <MarkdownEditor
                  markdown={field.value || ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Tell your story..."
                  contentEditableClassName="prose max-w-none min-h-[380px]"
                />
              )}
            />
            {formErrors.content && (
              <FieldError>{formErrors.content.message}</FieldError>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 order-1 lg:order-2">
          <div className="flex lg:flex-col flex-wrap lg:flex-nowrap gap-4 rounded-xl border border-border bg-card p-5 [&>div]:basis-full sm:[&>div]:basis-[calc(50%-0.5rem)] lg:[&>div]:basis-full [&>div]:shrink-0">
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

            <div className="gap-1.5">
              <InputField
                id="tags"
                label="Tags"
                required
                type="text"
                value={tagInput}
                onChange={(event) => setTagInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Add a tag, press Enter"
                error={formErrors?.tags?.message}
              />
              {tagsValue?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {tagsValue.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <X className="size-3" />
                        <span className="sr-only">Remove {tag}</span>
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="gap-1.5">
              <label className="text-sm font-medium">Cover Image</label>
              <ImageUpload
                type="blog"
                value={coverImageValue}
                onChange={setCoverUpload}
                disabled={isPending}
                DialogContentClassName="w-2xl max-w-full!"
              />
            </div>

            <div className="gap-1.5">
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
            </div>
          </div>
          <div className="hidden lg:block rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
            Drafts are private. Publishing makes your article visible in the
            public feed and on your profile.
          </div>
        </div>
      </div>
      <div className="lg:hidden rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
        Drafts are private. Publishing makes your article visible in the public
        feed and on your profile.
      </div>
    </div>
  );
}
