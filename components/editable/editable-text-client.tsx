"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useEditMode } from "./context";

type Props = {
  k: string;
  as: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  className?: string;
  fallback: string;
  saved?: string;
};

/** Plain text only: no formatting, at most one blank line in a row. */
function normalize(text: string) {
  return text
    .replace(/ /g, " ")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function EditableTextClient({ k, as: Tag, className, fallback, saved }: Props) {
  const editMode = useEditMode();
  const current = saved ?? fallback;
  const draft = editMode?.drafts[k];

  if (!editMode?.editing) {
    return (
      <Tag className={cn(className, "whitespace-pre-line")}>
        {typeof draft === "string" && draft !== "" ? draft : current}
      </Tag>
    );
  }

  return (
    <EditableField
      // Remount with fresh text after save/discard or when the saved value changes.
      key={`${editMode.version}:${saved ?? ""}`}
      k={k}
      Tag={Tag}
      className={className}
      fallback={fallback}
      current={current}
    />
  );
}

function EditableField({
  k,
  Tag,
  className,
  fallback,
  current,
}: {
  k: string;
  Tag: Props["as"];
  className?: string;
  fallback: string;
  current: string;
}) {
  const editMode = useEditMode()!;
  const ref = useRef<HTMLElement>(null);
  const draft = editMode.drafts[k];
  const isDirty = draft !== undefined;
  const draftText = typeof draft === "string" ? draft : undefined;

  // The element is uncontrolled while typing: React renders this text once,
  // and never touches it again, so the caret doesn't jump.
  const [initialText] = useState(() => draftText ?? current);

  // The same key can appear twice on a page (the phone in the contact
  // section and the footer). Mirror edits made in the other copy.
  useEffect(() => {
    const el = ref.current;
    if (!el || document.activeElement === el) return;
    const wanted = draftText ?? current;
    if (normalize(el.innerText) !== wanted) el.innerText = wanted;
  }, [draftText, current]);

  const onInput = (e: React.FormEvent<HTMLElement>) => {
    const text = normalize(e.currentTarget.innerText);
    editMode.setDraft(k, text === normalize(current) ? null : text);
  };

  // Paste as plain text, whatever was copied.
  const onPaste = (e: React.ClipboardEvent<HTMLElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") e.currentTarget.blur();
  };

  return (
    <Tag
      ref={ref as React.Ref<never>}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck={false}
      role="textbox"
      aria-multiline="true"
      aria-label="نص قابل للتعديل"
      title="اضغط للتعديل"
      data-placeholder={`فارغ: سيُعرض النص الافتراضي «${fallback}»`}
      onInput={onInput}
      onPaste={onPaste}
      onKeyDown={onKeyDown}
      // Text inside a link (phone, email) must not navigate while editing.
      onClick={(e) => e.preventDefault()}
      className={cn(
        className,
        "whitespace-pre-line cursor-text rounded-sm outline-2 outline-dashed outline-offset-4 transition-[outline-color]",
        "hover:outline-primary focus:outline-solid focus:outline-primary",
        "empty:before:content-[attr(data-placeholder)] empty:before:text-base empty:before:font-normal empty:before:opacity-60",
        isDirty ? "outline-amber-500" : "outline-primary/40",
      )}
    >
      {initialText}
    </Tag>
  );
}
