import Link from "next/link";
import { PenLine } from "lucide-react";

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

export default function EmptyMyBlogList() {
  return (
    <Empty className="border py-16">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PenLine />
        </EmptyMedia>
        <EmptyTitle>No posts yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t written any posts yet. Start sharing your thoughts!
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild size="sm">
          <Link href={ROUTES.my.blogs.create}>Write your first post</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
