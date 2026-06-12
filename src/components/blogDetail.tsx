import { IBlog } from "@/types/blog.types";
import { JSX } from "react";
import { BlogPublicActions } from "./blogPublicActions";
import { Author } from "./author";
import { BackButton } from "./backButton";
import { BlogStatus } from "./blogStatus";
import { getReadingTime } from "@/lib/utils";
import { Variants } from "@/lib/enums";
import { BlogPrivateActions } from "./blogPrivateActions";
import { ClockIcon } from "lucide-react";
import Link from "next/link";
import { FALLBACK_BLOG_COVER, ROUTES } from "@/lib/constants";
import { ImageWithFallback } from "./imageWithFallback";

interface BlogDetailProps {
  blog: IBlog;
  backHref?: string;
  backLabel?: string;
  variant?: Variants;
}

export const BlogDetail = ({
  blog,
  backHref,
  backLabel = "Back to posts",
  variant = Variants.PUBLIC,
}: BlogDetailProps): JSX.Element => {
  const isPublicVariant = variant === Variants.PUBLIC;

  const { author, category, status } = blog || {};

  return (
    <article className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div className="flex flex-col items-start justify-between gap-4">
        <BackButton label={backLabel} href={backHref} />
        <div className="flex w-full flex-col gap-2 items-start">
          <div className="flex w-full items-center gap-2 flex-wrap justify-between">
            <div className="flex items-center gap-2">
              {category && (
                <Link
                  href={
                    isPublicVariant
                      ? `${ROUTES.blogs.list}?category=${category?.slug}`
                      : `${ROUTES.my.blogs.list}?category=${category?.slug}`
                  }
                  className="px-2 py-0.5 border border-border text-xs rounded-sm text-muted-foreground"
                >
                  {category?.name}
                </Link>
              )}
              {!isPublicVariant && <BlogStatus status={status} />}
            </div>
            <BlogPrivateActions
              slug={blog?.slug}
              status={status}
              variant={variant}
            />
            <BlogPublicActions slug={blog?.slug} variant={variant} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">{blog.title}</h1>
          {isPublicVariant ? (
            <div className="flex w-full items-center justify-between gap-2 flex-wrap">
              {author && <Author {...author} />}
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="flex gap-1 items-center">
                  {getReadingTime(blog.content)}{" "}
                  <ClockIcon width={14} height={14} />
                </span>
              </div>
            </div>
          ) : (
            author && <Author {...author} />
          )}
        </div>
      </div>
      <ImageWithFallback
        loading="eager"
        fill
        className="w-full aspect-video rounded-lg"
        src={blog.coverImage?.url}
        alt={blog?.title}
        fallback={FALLBACK_BLOG_COVER}
      />

      <div className="border-t border-border pt-8">
        <p className="text-sm leading-7 text-foreground/80 whitespace-pre-wrap">
          {blog.content}
        </p>
      </div>
    </article>
  );
};
