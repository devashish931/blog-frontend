import { SearchX } from "lucide-react";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ROUTES } from "@/lib/constants";
import { BackButton } from "../backButton";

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
        <BackButton label="Back to all posts" href={backHref} />
      </EmptyContent>
    </Empty>
  );
}
