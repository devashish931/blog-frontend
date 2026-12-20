"use client";

import {
  MDXEditor,
  type MDXEditorProps,
  headingsPlugin,
  quotePlugin,
  listsPlugin,
  linkPlugin,
  linkDialogPlugin,
  thematicBreakPlugin,
  markdownShortcutPlugin,
  toolbarPlugin,
  UndoRedo,
  BoldItalicUnderlineToggles,
  BlockTypeSelect,
  ListsToggle,
  CreateLink,
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";
import { MarkdownLinkDialog } from "@/components/markdownLinkDialog";

// Editor shortcuts (e.g. Ctrl/Cmd+B for bold) are handled by the editor itself;
// don't let them bubble up to global listeners such as the sidebar toggle.
function stopShortcutPropagation(e: React.KeyboardEvent) {
  if (e.metaKey || e.ctrlKey) e.stopPropagation();
}

export function MarkdownEditor(props: MDXEditorProps) {
  return (
    <div onKeyDown={stopShortcutPropagation}>
      <MDXEditor
        {...props}
        plugins={[
          headingsPlugin(),
          quotePlugin(),
          listsPlugin(),
          linkPlugin(),
          linkDialogPlugin({ LinkDialog: MarkdownLinkDialog }),
          thematicBreakPlugin(),
          markdownShortcutPlugin(),
          toolbarPlugin({
            toolbarContents: () => (
              <>
                <UndoRedo />
                <BoldItalicUnderlineToggles />
                <BlockTypeSelect />
                <ListsToggle options={["bullet", "number"]} />
                <CreateLink />
              </>
            ),
          }),
        ]}
      />
    </div>
  );
}
