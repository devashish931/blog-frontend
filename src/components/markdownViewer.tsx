import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { cn } from "@/lib/utils";

interface MarkdownViewerProps {
  markdown: string;
  className?: string;
}

export function MarkdownViewer({ markdown, className }: MarkdownViewerProps) {
  return (
    <div className={cn("prose max-w-none", className)}>
      <Markdown rehypePlugins={[rehypeRaw]}>{markdown}</Markdown>
    </div>
  );
}
