import { getSingleBlog } from "@/services/blogs.service";

export default async function Home({ params }) {
  const { slug } = await params;

  const blogData = await getSingleBlog(slug);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h2 className="text-2xl font-bold">{blogData?.title}</h2>
      <p className="text-lg">{blogData?.content}</p>
    </div>
  );
}
