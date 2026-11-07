import { getIsAdmin, getSavedLink } from "@/lib/page-content";
import { EditableLinkClient, SiteLink } from "./editable-link-client";

type EditableLinkProps = {
  /** Content key; must also be listed in hemam-backend/config/page_content.php. */
  k: string;
  /** Default label (ignored with hideLabel). */
  label?: string;
  /** Default URL: /internal-path, https://..., mailto:, tel:. */
  href: string;
  className?: string;
  /** Icon-only link: the label is neither shown nor edited. */
  hideLabel?: boolean;
  ariaLabel?: string;
  /** Rendered after the label (an icon). */
  children?: React.ReactNode;
};

/**
 * A link whose label and URL an admin can change in place.
 * External URLs open in a new tab.
 */
export async function EditableLink({
  k,
  label = "",
  href,
  className,
  hideLabel,
  ariaLabel,
  children,
}: EditableLinkProps) {
  const [saved, isAdmin] = await Promise.all([getSavedLink(k), getIsAdmin()]);
  const fallback = { label, url: href };
  const value = saved ? { label: hideLabel ? "" : saved.label, url: saved.url } : fallback;

  const shared = { className, hideLabel, ariaLabel, children };

  if (!isAdmin) return <SiteLink value={value} {...shared} />;

  return (
    <EditableLinkClient
      k={k}
      value={value}
      fallback={fallback}
      hasSaved={saved !== undefined}
      {...shared}
    />
  );
}
