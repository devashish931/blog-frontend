import { IBlog } from "@/types/blog.types";
import { JSX } from "react";
import { BlogActions } from "./blogActions";
import { Author } from "./author";
import { BackButton } from "./backButton";

interface BlogDetailProps {
  blog: IBlog;
  backHref: string;
  backLabel?: string;
  showActions?: boolean;
  variant?: "public" | "private";
}

export const BlogDetail = ({
  blog,
  backHref,
  backLabel = "Back to posts",
  showActions = false,
  variant = "public",
}: BlogDetailProps): JSX.Element => {
  const isPublicVariant = variant === "public";

  const { author, category } = blog || {};

  return (
    <article className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div className="flex flex-col items-start justify-between gap-4">
        <BackButton label={backLabel} href={backHref} />
        <div className="w-full flex gap-3 items-start">
          <div className="flex flex-col gap-3 grow">
            {category && (
              <p className="inline px-2 py-1 border border-gray-400 text-xs rounded-sm w-fit">
                {category?.name}
              </p>
            )}
            <h1 className="text-3xl font-bold tracking-tight">{blog.title}</h1>
            {author && isPublicVariant ? <Author {...author} /> : null}
          </div>
          {showActions && <BlogActions slug={blog?.slug} />}
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <p className="text-sm leading-7 text-foreground/80 whitespace-pre-wrap">
          {blog.content}
        </p>
      </div>
    </article>
  );
};
