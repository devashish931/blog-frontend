"use client";

import { InputField } from "@/components/inputField";
import { TextareaField } from "@/components/textareaField";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function CreateBlogPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col flex-1">
      <div className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">New Post</h1>
          <p className="text-sm text-muted-foreground">
            Write and publish a new blog post.
          </p>
        </div>

        <form className="flex flex-col gap-5">
          <InputField
            name="title"
            type="text"
            placeholder="Post title"
            label="Title"
            required
          />

          <TextareaField
            name="content"
            placeholder="Write your post..."
            label="Content"
            required
            className="min-h-48"
          />

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="outline" onClick={router.back}>
              Cancel
            </Button>
            <Button type="submit">Publish</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
