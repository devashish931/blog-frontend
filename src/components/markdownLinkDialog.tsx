"use client";

import * as React from "react";
import { useCellValues, usePublisher } from "@mdxeditor/gurx";
import {
  linkDialogState$,
  updateLink$,
  cancelLinkEdit$,
  removeLink$,
  showLinkTitleField$,
} from "@mdxeditor/editor";
import { Unlink2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function MarkdownLinkDialog() {
  const [linkDialogState, showLinkTitleField] = useCellValues(
    linkDialogState$,
    showLinkTitleField$,
  );
  const updateLink = usePublisher(updateLink$);
  const cancelLinkEdit = usePublisher(cancelLinkEdit$);
  const removeLink = usePublisher(removeLink$);
  const setLinkDialogState = usePublisher(linkDialogState$);

  const [url, setUrl] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [text, setText] = React.useState("");

  React.useEffect(() => {
    if (linkDialogState.type === "edit") {
      setUrl(linkDialogState.url);
      setTitle(linkDialogState.title);
      setText(linkDialogState.text);
    }
  }, [linkDialogState]);

  if (linkDialogState.type !== "edit") return <></>;

  const isExistingLink = linkDialogState.initialUrl !== "";

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    updateLink({ url, title, text });
  };

  const handleRemove = () => {
    removeLink();
    setLinkDialogState({ type: "inactive" });
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) cancelLinkEdit();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>
              {isExistingLink ? "Edit link" : "Insert link"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="link-url">URL</Label>
            <Input
              id="link-url"
              autoFocus
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://example.com"
            />
          </div>

          {linkDialogState.withAnchorText && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="link-text">Text</Label>
              <Input
                id="link-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Link text"
              />
            </div>
          )}

          {showLinkTitleField && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="link-title">Title</Label>
              <Input
                id="link-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Shown on hover"
              />
            </div>
          )}

          <DialogFooter>
            {isExistingLink && (
              <Button
                type="button"
                variant="outline"
                onClick={handleRemove}
                className="sm:mr-auto"
              >
                <Unlink2 /> Remove link
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={() => cancelLinkEdit()}
            >
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
