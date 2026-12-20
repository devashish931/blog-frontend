import { UserX } from "lucide-react";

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

export default function EmptyAuthor() {
  return (
    <Empty className="border py-16">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <UserX />
        </EmptyMedia>
        <EmptyTitle>Author not found</EmptyTitle>
        <EmptyDescription>
          The profile you&apos;re looking for doesn&apos;t exist or may have
          been removed.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <BackButton label="Back to all posts" href={ROUTES.blogs.list} />
      </EmptyContent>
    </Empty>
  );
}
