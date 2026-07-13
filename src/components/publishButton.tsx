import { Globe, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { ComponentProps } from "react";

interface PublishButtonProps extends ComponentProps<typeof Button> {
  isPublished: boolean;
}

export function PublishButton({ isPublished, ...props }: PublishButtonProps) {
  return (
    <Button type="button" {...props}>
      {isPublished ? <EyeOff /> : <Globe />}
      {isPublished ? "Unpublish" : "Publish"}
    </Button>
  );
}
