import { getIsAdmin, getSavedText } from "@/lib/page-content";
import { ImageEditTrigger } from "./image-edit-trigger";

type EditableImageProps = {
  /** Content key (type "image") in hemam-backend/config/page_content.php. */
  k: string;
  /** Built-in default image, e.g. "/logo.png". */
  fallback: string;
  /** Shown in the editor ("شعار الموقع", "صورة الخلفية"). */
  label: string;
  /**
   * "inline" wraps the image in an inline-block (logos); "block" in a full
   * width block, with the change button in its corner (backgrounds).
   */
  layout?: "inline" | "block";
  /** Uploads are scaled down to this width in the browser first. */
  maxWidth?: number;
  /** Renders the image with the current URL. */
  children: (src: string) => React.ReactNode;
};

/**
 * An image an admin can replace in place. Usage:
 *   <EditableImage k="site.logo" fallback="/logo.png" label="الشعار">
 *     {(src) => <Image src={src} ... />}
 *   </EditableImage>
 */
export async function EditableImage({
  k,
  fallback,
  label,
  layout = "inline",
  maxWidth = 2000,
  children,
}: EditableImageProps) {
  const [saved, isAdmin] = await Promise.all([getSavedText(k), getIsAdmin()]);
  const src = saved ?? fallback;

  if (!isAdmin) return <>{children(src)}</>;

  return (
    <ImageEditTrigger
      k={k}
      label={label}
      currentSrc={src}
      hasSaved={saved !== undefined}
      layout={layout}
      maxWidth={maxWidth}
    >
      {children(src)}
    </ImageEditTrigger>
  );
}
