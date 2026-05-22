import { Item, ItemGroup, ItemHeader, ItemTitle } from "@/components/ui/item";
import { getBlogs } from "@/services/blogs.service";
import Link from "next/link";

export default async function Home() {
  const blogsData = await getBlogs();

  const blogs = blogsData?.blogs;

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {!blogs?.length ? (
        <div className="flex flex-col items-center gap-4">No blogs found</div>
      ) : (
        <ItemGroup>
          {blogs?.map((blog: any) => (
            <Item key={blog.slug}>
              <ItemHeader>
                <ItemTitle>
                  <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                </ItemTitle>
              </ItemHeader>
            </Item>
          ))}
        </ItemGroup>
      )}
    </div>
  );
}
