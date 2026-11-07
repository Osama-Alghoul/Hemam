import { cn } from "@/lib/utils";
import { getIsAdmin, getPageContent } from "@/lib/page-content";
import { EditableTextClient } from "./editable-text-client";

type EditableTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

type EditableTextProps = {
  /** Content key; must also be listed in hemam-backend/config/page_content.php. */
  k: string;
  as?: EditableTag;
  className?: string;
  /** The built-in default text, shown until an admin saves something else. */
  children: string;
};

/**
 * A piece of text an admin can edit in place on the live page.
 * Visitors get a plain element with the saved text (or the default);
 * the editing component is only rendered for a logged-in admin.
 */
export async function EditableText({
  k,
  as: Tag = "span",
  className,
  children: fallback,
}: EditableTextProps) {
  const [content, isAdmin] = await Promise.all([
    getPageContent(),
    getIsAdmin(),
  ]);
  const value = content[k];
  const saved = typeof value === "string" ? value : undefined;

  if (!isAdmin) {
    return (
      <Tag className={cn(className, "whitespace-pre-line")}>
        {saved ?? fallback}
      </Tag>
    );
  }

  return (
    <EditableTextClient
      k={k}
      as={Tag}
      className={className}
      fallback={fallback}
      saved={saved}
    />
  );
}
