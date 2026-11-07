"use server";

import { cookies } from "next/headers";
import { updateTag } from "next/cache";
import { PAGE_CONTENT_TAG } from "@/lib/page-content";
import type { Draft } from "@/components/editable/context";

const API_BASE =
  process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

export type SaveContentResult = { ok: true } | { ok: false; message: string };

/** A card list (home.goals.cards): every card's fields, in order. */
export type ListValue = Record<string, string>[];

/**
 * Saves edited texts, links and card lists. "" restores the component's
 * default (for an image key it also deletes the uploaded file).
 */
export async function savePageContent(
  entries: { key: string; value: Draft | ListValue }[],
): Promise<SaveContentResult> {
  if (entries.length === 0) return { ok: true };

  const token = (await cookies()).get("admin_token");
  if (!token) {
    return { ok: false, message: "انتهت الجلسة، سجّل الدخول من جديد." };
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/admin/content`, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Cookie: `admin_token=${token.value}`,
      },
      body: JSON.stringify({ contents: entries }),
      cache: "no-store",
    });
  } catch {
    return { ok: false, message: "تعذّر الاتصال بالخادم، حاول مرة أخرى." };
  }

  if (res.status === 401) {
    return { ok: false, message: "انتهت الجلسة، سجّل الدخول من جديد." };
  }

  if (!res.ok) {
    const json = await res.json().catch(() => null);
    const firstError = json?.errors
      ? (Object.values(json.errors).flat()[0] as string | undefined)
      : undefined;
    return {
      ok: false,
      message: firstError || json?.message || "تعذّر حفظ التعديلات.",
    };
  }

  // Expire the shared content cache now, so visitors (and this admin's
  // refreshed page) get the new text on the very next render.
  updateTag(PAGE_CONTENT_TAG);
  return { ok: true };
}
