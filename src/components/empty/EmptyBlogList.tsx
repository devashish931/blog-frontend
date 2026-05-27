import Link from "next/link";
import { FileText } from "lucide-react";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export default function EmptyBlogList() {
  return (
    <Empty className="border py-16">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileText />
        </EmptyMedia>
        <EmptyTitle>No posts yet</EmptyTitle>
        <EmptyDescription>
          There are no blog posts published yet. Be the first to write one!
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild size="sm">
          <Link href={ROUTES.my.blogs.create}>Write first post</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
