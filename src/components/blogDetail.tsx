import { IBlog } from "@/types/blog.types";
import { JSX } from "react";
import { BlogPublicActions } from "./blogPublicActions";
import { Author } from "./author";
import { BackButton } from "./backButton";
import { BlogStatus } from "./blogStatus";
import { formatDate, getReadingTime } from "@/lib/utils";
import { Variants } from "@/lib/enums";
import { BlogPrivateActions } from "./blogPrivateActions";
import { DeactivateBlogButton } from "./deactivateBlogButton";
import { BlogLikeButton } from "./blogLikeButton";
import { BlogShareButton } from "./blogShareButton";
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
  const isAdminVariant = variant === Variants.ADMIN;
  const isPrivateVariant = variant === Variants.PRIVATE;

  const { author, category, status, description } = blog || {};
  const displayDate = blog.publishedAt || blog.createdAt;

  return (
    <article className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-6">
      {/* Back + category + status */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <BackButton label={backLabel} href={backHref} />
        <div className="flex items-center gap-2">
          {category && (
            <Link
              href={
                isPublicVariant
                  ? `${ROUTES.blogs.list}?category=${category?.slug}`
                  : isAdminVariant
                    ? `${ROUTES.admin.blogs.list}?category=${category?.slug}`
                    : `${ROUTES.my.blogs.list}?category=${category?.slug}`
              }
              className="px-2 py-0.5 border border-border text-xs rounded-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {category?.name}
            </Link>
          )}
          {!isPublicVariant && <BlogStatus status={status} />}
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold tracking-tight leading-tight">
        {blog.title}
      </h1>

      {/* Description / lead */}
      {description && (
        <p className="text-xl text-muted-foreground leading-relaxed -mt-2">
          {description}
        </p>
      )}

      {/* Author row: avatar · name · reading time · date */}
      <div className="flex items-center gap-2 flex-wrap">
        {author && <Author {...author} />}
        <span className="text-muted-foreground text-sm">·</span>
        <span className="text-sm text-muted-foreground">
          {getReadingTime(blog.content)}
        </span>
        {displayDate && (
          <>
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-sm text-muted-foreground">
              {formatDate(displayDate)}
            </span>
          </>
        )}
      </div>

      {/* Action bar */}
      <div className="border-y border-border py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <BlogLikeButton initialCount={142} />
          <BlogShareButton count={28} />
        </div>
        <div className="flex items-center gap-1">
          {isPrivateVariant && (
            <BlogPrivateActions
              slug={blog?.slug}
              status={status}
              variant={variant}
            />
          )}
          {isAdminVariant && <DeactivateBlogButton slug={blog?.slug} />}
          <BlogPublicActions slug={blog?.slug} variant={variant} />
        </div>
      </div>

      {/* Cover image */}
      <ImageWithFallback
        loading="eager"
        fill
        className="w-full aspect-video rounded-md"
        src={blog.coverImage?.url}
        alt={blog?.title}
        fallback={FALLBACK_BLOG_COVER}
      />

      {/* Content */}
      <div>
        <p className="text-base leading-8 text-foreground/90 whitespace-pre-wrap">
          {blog.content}
        </p>
      </div>
    </article>
  );
};
