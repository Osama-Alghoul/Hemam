import { cache } from "react";
import { cookies } from "next/headers";
import type { LinkValue } from "@/components/editable/values";

// Server-only helpers for the in-place content editor.

const API_BASE =
  process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

export const PAGE_CONTENT_TAG = "page-content";

/** Text and image values are strings (an image is its URL); links are objects. */
export type PageContent = Record<string, string | LinkValue>;

/**
 * Every saved value as {key: value}. A key with no saved value is simply
 * absent, and the component shows its built-in default.
 *
 * Cached in Next's data cache (shared by all visitors) and expired when an
 * admin saves (`updateTag`/`revalidateTag` on PAGE_CONTENT_TAG).
 */
export const getPageContent = cache(async (): Promise<PageContent> => {
  try {
    const res = await fetch(`${API_BASE}/api/v1/content`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300, tags: [PAGE_CONTENT_TAG] },
    });
    if (!res.ok) return {};
    const json = await res.json();
    return json?.data && typeof json.data === "object" ? json.data : {};
  } catch (error) {
    console.error("Error fetching page content:", error);
    return {};
  }
});

/** The saved text (or image URL) for a key, or undefined. */
export async function getSavedText(key: string): Promise<string | undefined> {
  const value = (await getPageContent())[key];
  return typeof value === "string" ? value : undefined;
}

/** The saved link for a key, or undefined. */
export async function getSavedLink(key: string): Promise<LinkValue | undefined> {
  const value = (await getPageContent())[key];
  return value && typeof value === "object" && typeof value.url === "string"
    ? { label: value.label ?? "", url: value.url }
    : undefined;
}

/**
 * True when the visitor holds an admin_token the backend still accepts.
 * Visitors without the cookie never trigger a backend call.
 */
export const getIsAdmin = cache(async (): Promise<boolean> => {
  const token = (await cookies()).get("admin_token");
  if (!token) return false;

  try {
    const res = await fetch(`${API_BASE}/api/admin/check`, {
      headers: {
        Accept: "application/json",
        Cookie: `admin_token=${token.value}`,
      },
      cache: "no-store",
    });
    if (!res.ok) return false;
    const json = await res.json();
    return json?.authenticated === true;
  } catch {
    return false;
  }
});

/** "+972 52-480 9090" → "tel:+972524809090". */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
