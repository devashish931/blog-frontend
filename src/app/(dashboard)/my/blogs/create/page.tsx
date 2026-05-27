"use client";

import { InputField } from "@/components/inputField";
import { TextareaField } from "@/components/textareaField";
import { Button } from "@/components/ui/button";
import { BlogValidationMessages, ROUTES } from "@/lib/constants";
import { ApiError } from "@/lib/error";
import { createBlogService } from "@/services/userBlogs.service";
import { BlogInputs } from "@/types/blog.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const CreateBlogValidationSchema = z.object({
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
});

export default function CreateBlogPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
  } = useForm<BlogInputs>({
    resolver: zodResolver(CreateBlogValidationSchema),
  });
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: BlogInputs) => {
    startTransition(async () => {
      try {
        const response = await createBlogService(data);
        const slug = response?.data?.slug;
        if (slug) router.push(ROUTES.my.blogs.detail(slug));
      } catch (error) {
        if (error instanceof ApiError) toast.error(error?.message);
      }
    });
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">New Post</h1>
          <p className="text-sm text-muted-foreground">
            Write and publish a new blog post.
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            type="text"
            placeholder="Post title"
            label="Title"
            required
            error={formErrors?.title?.message}
            {...register("title")}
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
            <Button type="submit">Publish</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
