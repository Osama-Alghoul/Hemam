"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEditMode } from "./context";
import { isExternalUrl, isLinkValue, type LinkValue } from "./values";

export type EditableLinkClientProps = {
  k: string;
  /** What is shown now: the saved link, or the default. */
  value: LinkValue;
  /** The built-in default, restored when the admin clears the saved one. */
  fallback: LinkValue;
  hasSaved: boolean;
  className?: string;
  /** Icon-only link (social icons, WhatsApp): no label is shown or edited. */
  hideLabel?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
  children?: React.ReactNode;
};

// The popover editor only loads once an admin turns on edit mode.
const LinkEditor = dynamic(() => import("./link-editor"), {
  ssr: false,
  loading: () => null,
});

/**
 * Renders like a normal link for visitors (it's also used by the navbar,
 * which renders for everyone); in edit mode a click opens the link editor.
 */
export function EditableLinkClient(props: EditableLinkClientProps) {
  const editMode = useEditMode();
  const draft = editMode?.drafts[props.k];
  const shown =
    draft === "" ? props.fallback : isLinkValue(draft) ? draft : props.value;

  if (editMode?.editing) {
    return (
      <LinkEditor {...props} shown={shown} isDirty={draft !== undefined}>
        <SiteLink {...props} value={shown} onClick={undefined} preview />
      </LinkEditor>
    );
  }

  return <SiteLink {...props} value={shown} />;
}

export function SiteLink({
  value,
  className,
  hideLabel,
  ariaLabel,
  onClick,
  children,
  preview,
}: Pick<
  EditableLinkClientProps,
  "value" | "className" | "hideLabel" | "ariaLabel" | "onClick" | "children"
> & { preview?: boolean }) {
  const content = (
    <>
      {!hideLabel && value.label}
      {children}
    </>
  );
  const label = ariaLabel ?? (hideLabel ? undefined : value.label);

  // In edit mode the link is only a preview: the editor wraps it and
  // handles the click.
  if (preview) {
    return (
      <span className={className} aria-label={label}>
        {content}
      </span>
    );
  }

  if (isExternalUrl(value.url)) {
    return (
      <a
        href={value.url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={label}
        title={hideLabel ? label : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  if (/^(mailto|tel):/i.test(value.url)) {
    return (
      <a href={value.url} className={className} aria-label={label} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <Link href={value.url} className={className} aria-label={label} onClick={onClick}>
      {content}
    </Link>
  );
}
