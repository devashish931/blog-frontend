import { IBlog } from "@/types/blog.types";
import { JSX } from "react";
import { BlogActions } from "./blogActions";
import { Author } from "./author";
import { BackButton } from "./backButton";
import { BlogStatus } from "./blogStatus";
import { CopyLinkButton } from "./copyLinkButton";
import { getReadingTime } from "@/lib/utils";

interface BlogDetailProps {
  blog: IBlog;
  backHref?: string;
  backLabel?: string;
  variant?: "public" | "private";
}

export const BlogDetail = ({
  blog,
  backHref,
  backLabel = "Back to posts",
  variant = "public",
}: BlogDetailProps): JSX.Element => {
  const isPublicVariant = variant === "public";

  const { author, category, status } = blog || {};

  return (
    <article className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div className="flex flex-col items-start justify-between gap-4">
        <BackButton label={backLabel} href={backHref} />
        <div className="w-full flex gap-3 items-start">
          <div className="flex flex-col gap-3 grow">
            <div className="flex items-center gap-2 flex-wrap">
              {category && (
                <span className="px-2 py-0.5 border border-border text-xs rounded-sm text-muted-foreground">
                  {category?.name}
                </span>
              )}
              {!isPublicVariant && <BlogStatus status={status} />}
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{blog.title}</h1>
            {isPublicVariant ? (
              <div className="flex items-center justify-between gap-2 flex-wrap">
                {author && <Author {...author} />}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span>{getReadingTime(blog.content)}</span>
                  <CopyLinkButton />
                </div>
              </div>
            ) : (
              author && <Author {...author} />
            )}
          </div>
          {!isPublicVariant && (
            <BlogActions slug={blog?.slug} status={status} />
          )}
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
