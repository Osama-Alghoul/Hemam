// Plain helpers shared by server and client code (no "use client" here:
// server components must be able to call these).

export type LinkValue = { label: string; url: string };

export function isLinkValue(value: unknown): value is LinkValue {
  return (
    typeof value === "object" &&
    value !== null &&
    "url" in value &&
    typeof (value as LinkValue).url === "string"
  );
}

/** Same rule as the backend: internal paths, #anchors, http(s), mailto:, tel:. */
export function isAllowedUrl(url: string) {
  if (!url || url.length > 500 || /\s/.test(url)) return false;
  if (url.startsWith("#") || (url.startsWith("/") && !url.startsWith("//"))) {
    return true;
  }
  if (/^(mailto|tel):.+/i.test(url)) return true;
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}
