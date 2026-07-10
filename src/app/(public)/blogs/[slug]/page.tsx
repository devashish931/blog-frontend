import { BlogDetail } from "@/components/blogDetail";
import { EmptyBlogDetail } from "@/components/empty";
import { ROUTES } from "@/lib/constants";
import { getSingleBlog } from "@/services/blogs.service";
import { IBlog } from "@/types/blog.types";
import { Nullable } from "@/types/common.types";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  let blogData: Nullable<IBlog> = null;

  try {
    const { slug } = await params;
    blogData = await getSingleBlog(slug);
  } catch (error) {
    console.error("Error while fetching blog data:", error);
  }

  if (!blogData) {
    return (
      <div className="max-w-4xl mx-auto w-full px-4 py-10">
        <EmptyBlogDetail />
      </div>
    );
  }

  return <BlogDetail blog={blogData} backHref={ROUTES.blogs.list} />;
}
