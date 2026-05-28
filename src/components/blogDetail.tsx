import { IBlog } from "@/types/blog.types";
import Link from "next/link";
import { JSX } from "react";
import { BlogActions } from "./blogActions";

interface BlogDetailProps {
  blog: IBlog;
  backHref: string;
  backLabel?: string;
  showActions?: boolean;
}

export const BlogDetail = ({
  blog,
  backHref,
  backLabel = "← Back to posts",
  showActions = false,
}: BlogDetailProps): JSX.Element => {
  return (
    <article className="max-w-2xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-3">
          <Link
            href={backHref}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
          >
            {backLabel}
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">{blog.title}</h1>
        </div>

        {showActions && <BlogActions slug={blog?.slug} />}
      </div>

      <div className="border-t border-border pt-8">
        <p className="text-sm leading-7 text-foreground/80 whitespace-pre-wrap">
          {blog.content}
        </p>
      </div>
    </article>
  );
};
