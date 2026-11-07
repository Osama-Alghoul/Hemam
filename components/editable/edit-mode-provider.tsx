"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { usePathname } from "next/navigation";
import { Check, Loader2, Pencil, Undo2, X } from "lucide-react";
import toast from "react-hot-toast";
import { savePageContent } from "@/app/actions/page-content";

// Rendered only for a logged-in admin (see app/layout.tsx), so visitors never
// load this file.

type EditModeContextValue = {
  editing: boolean;
  /** Unsaved edits, by content key. "" means "restore the default text". */
  drafts: Record<string, string>;
  /** Pass null when the text is back to its saved value. */
  setDraft: (key: string, value: string | null) => void;
  /** Bumped on save/discard so editable elements remount with fresh text. */
  version: number;
};

const EditModeContext = createContext<EditModeContextValue | null>(null);

export function useEditMode() {
  return useContext(EditModeContext);
}

const STORAGE_KEY = "hemam:edit-mode";

export function EditModeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const onAdminPages = pathname?.startsWith("/admin") ?? false;

  const [editing, setEditing] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [version, setVersion] = useState(0);
  const [isSaving, startSaving] = useTransition();

  // Remember edit mode across page navigations and reloads in this tab.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") setEditing(true);
    } catch {}
  }, []);

  const toggleEditing = (next: boolean) => {
    setEditing(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {}
  };

  const setDraft = useCallback((key: string, value: string | null) => {
    setDrafts((prev) => {
      if (value === null) {
        if (!(key in prev)) return prev;
        const { [key]: _, ...rest } = prev;
        return rest;
      }
      if (prev[key] === value) return prev;
      return { ...prev, [key]: value };
    });
  }, []);

  const pendingCount = Object.keys(drafts).length;

  // Warn before closing or reloading the tab with unsaved edits.
  useEffect(() => {
    if (pendingCount === 0) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [pendingCount]);

  const discard = () => {
    setDrafts({});
    setVersion((v) => v + 1);
  };

  const save = () => {
    const entries = Object.entries(drafts).map(([key, value]) => ({
      key,
      value,
    }));
    startSaving(async () => {
      const result = await savePageContent(entries);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      setDrafts({});
      setVersion((v) => v + 1);
      toast.success("تم حفظ التعديلات");
    });
  };

  const value = useMemo(
    () => ({ editing: editing && !onAdminPages, drafts, setDraft, version }),
    [editing, onAdminPages, drafts, setDraft, version],
  );

  return (
    <EditModeContext.Provider value={value}>
      {children}

      {!onAdminPages && (
        <div
          dir="rtl"
          className="fixed bottom-5 left-5 z-[1000] flex items-center gap-2 font-sans"
        >
          {pendingCount > 0 ? (
            <div className="flex items-center gap-3 rounded-full bg-gray-900 px-4 py-2 text-sm text-white shadow-xl">
              <span>
                لديك {pendingCount}{" "}
                {pendingCount === 1 ? "تعديل غير محفوظ" : "تعديلات غير محفوظة"}
              </span>
              <button
                type="button"
                onClick={discard}
                disabled={isSaving}
                className="flex items-center gap-1 rounded-full px-3 py-1.5 hover:bg-white/10 disabled:opacity-50"
              >
                <Undo2 className="h-4 w-4" />
                تراجع
              </button>
              <button
                type="button"
                onClick={save}
                disabled={isSaving}
                className="flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 font-bold hover:bg-primary/90 disabled:opacity-70"
              >
                {isSaving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
                حفظ
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => toggleEditing(!editing)}
              className={
                editing
                  ? "flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-bold text-white shadow-xl hover:bg-gray-800"
                  : "flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-xl hover:bg-primary/90"
              }
            >
              {editing ? (
                <>
                  <X className="h-4 w-4" />
                  إنهاء التعديل
                </>
              ) : (
                <>
                  <Pencil className="h-4 w-4" />
                  تعديل الصفحة
                </>
              )}
            </button>
          )}
        </div>
      )}
    </EditModeContext.Provider>
  );
}
