"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

/**
 * Dashboard pages: opens the edit dialog for `?edit=<id>` once the list has
 * loaded (the public site's "تعديل في لوحة التحكم" shortcut links here).
 * The param is removed first, so a reload doesn't reopen the dialog and a
 * second run (React Strict Mode) finds nothing to do.
 */
export function useEditDeepLink<T extends { id: number | string }>(
  loading: boolean,
  items: T[],
  onEdit: (item: T) => void,
) {
  useEffect(() => {
    if (loading) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("edit");
    if (!id) return;

    params.delete("edit");
    const query = params.toString();
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + (query ? `?${query}` : ""),
    );

    const item = items.find((it) => String(it.id) === id);
    if (item) onEdit(item);
    else toast.error("لم يتم العثور على العنصر المطلوب.");
    // onEdit is a fresh function each render; loading/items are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, items]);
}
