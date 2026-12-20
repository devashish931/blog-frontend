import BlogForm from "@/components/blogForm";
import { getDecodedParams } from "@/lib/utils";
import { EmptyBlogDetail } from "@/components/empty";
import { getMySingleBlog } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { Nullable } from "@/types/common.types";

export default async function UpdateBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  let blogData: Nullable<IBlog> = null;

  const { slug } = await getDecodedParams(params);
  try {
    blogData = await getMySingleBlog(slug);
  } catch (error) {
    console.error("Error while fetching blog data:", error);
  }

  if (!blogData) {
    return (
      <div className="flex flex-col flex-1">
        <div className="max-w-4xl mx-auto w-full px-4 py-10">
          <EmptyBlogDetail />
        </div>
      </div>
    );
  }

  const { title, description, content, category, coverImage, status, tags } =
    blogData;

  return (
    <BlogForm
      action="update"
      values={{
        title,
        description,
        content,
        category: category?.slug,
        coverImage: coverImage ?? undefined,
        tags,
      }}
      slug={slug}
      status={status}
    />
  );
}
