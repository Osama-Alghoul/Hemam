import { cache } from "react";
import { cookies } from "next/headers";

// Server-only helpers for the in-place content editor.

const API_BASE =
  process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

export const PAGE_CONTENT_TAG = "page-content";

export type PageContent = Record<string, string>;

/**
 * Every saved value as {key: value}. A key with no saved value is simply
 * absent, and the component shows its built-in default text.
 *
 * Cached in Next's data cache (shared by all visitors) and invalidated with
 * `updateTag(PAGE_CONTENT_TAG)` when an admin saves.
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
