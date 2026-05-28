import Link from "next/link";
import { SearchX } from "lucide-react";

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

interface EmptyBlogDetailProps {
  backHref?: string;
}

export default function EmptyBlogDetail({
  backHref = ROUTES.blogs.list,
}: EmptyBlogDetailProps) {
  return (
    <Empty className="border py-16">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchX />
        </EmptyMedia>
        <EmptyTitle>Blog not found</EmptyTitle>
        <EmptyDescription>
          The post you&apos;re looking for doesn&apos;t exist or may have been
          removed.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild size="sm" variant="outline">
          <Link href={backHref}>← Back to all posts</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
