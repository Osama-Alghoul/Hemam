// Browser-only: shrinks a picked image before it's uploaded.

export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

/**
 * Scales a photo down to `maxWidth` (and re-encodes it when it's still
 * larger than `maxBytes`), so big phone photos stay under the upload
 * limits. PNG and WebP keep their format (logos need transparency).
 */
export async function prepareImage(
  file: File,
  maxWidth: number,
  maxBytes = 2 * 1024 * 1024,
): Promise<File> {
  const bitmap = await createImageBitmap(file);
  if (bitmap.width <= maxWidth && file.size <= maxBytes) {
    bitmap.close();
    return file;
  }

  const scale = Math.min(1, maxWidth / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const type =
    file.type === "image/png" || file.type === "image/webp" ? file.type : "image/jpeg";
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, 0.85),
  );
  if (!blob) return file;

  const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
  const base = file.name.replace(/\.[^.]+$/, "") || "image";
  return new File([blob], `${base}.${ext}`, { type });
}
