"use client";

import { createContext, useContext, useState, useTransition } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { savePageContent } from "@/app/actions/page-content";
import { useEditMode } from "../context";
import {
  CARD_SCHEMAS,
  LIST_CONTENT_KEYS,
  type CardItem,
  type CardResource,
} from "./schemas";

// Only rendered for a logged-in admin: the section's server component
// renders plain markup for visitors.

const CardFormDialog = dynamic(() => import("./card-form-dialog"), { ssr: false });
const DeleteCardDialog = dynamic(() => import("./delete-card-dialog"), { ssr: false });

export type CardFormValues = Record<string, string | boolean>;

type CollectionContextValue = {
  resource: CardResource;
  items: CardItem[];
  busyId: string | number | null;
  canAdd: boolean;
  canRestoreDefaults: boolean;
  openCreate: () => void;
  openEdit: (id: CardItem["id"]) => void;
  askDelete: (id: CardItem["id"]) => void;
  move: (id: CardItem["id"], direction: -1 | 1) => void;
  toggleHidden: (id: CardItem["id"]) => void;
  restoreDefaults: () => void;
};

const CollectionContext = createContext<CollectionContextValue | null>(null);

export function useCardCollection() {
  return useContext(CollectionContext);
}

type ApiResult = { ok: true } | { ok: false; message: string; errors?: Record<string, string[]> };

/** Calls the /api/admin/cards proxy (statistics, partners, trainers). */
async function cardsApi(fields: Record<string, string | Blob>): Promise<ApiResult> {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.append(key, value);
  try {
    const res = await fetch("/api/admin/cards", { method: "POST", body });
    const json = await res.json().catch(() => null);
    if (res.ok) return { ok: true };
    return {
      ok: false,
      message: json?.message || "تعذّر حفظ التعديل.",
      errors: json?.errors,
    };
  } catch {
    return { ok: false, message: "تعذّر الاتصال بالخادم، حاول مرة أخرى." };
  }
}

function toFormFields(values: CardFormValues) {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(values)) {
    out[k] = typeof v === "boolean" ? (v ? "1" : "0") : v;
  }
  return out;
}

type Props = {
  resource: CardResource;
  items: CardItem[];
  /** Merged into every create (e.g. the next trainer `order`). */
  createDefaults?: CardFormValues;
  /** List resources (goals): the built-in cards are showing, nothing saved. */
  usingDefaults?: boolean;
  children: React.ReactNode;
};

/**
 * Holds one section's cards for the in-place editor and performs every
 * change. Changes save immediately, then the page re-renders from the
 * server. Goal cards are one saved list (page_contents); the others go
 * through the backend's own endpoints.
 */
export function CardCollection({
  resource,
  items,
  createDefaults,
  usingDefaults = false,
  children,
}: Props) {
  const router = useRouter();
  const editMode = useEditMode();
  const schema = CARD_SCHEMAS[resource];
  const listKey = LIST_CONTENT_KEYS[resource];

  const [busyId, setBusyId] = useState<CardItem["id"] | null>(null);
  const [, startRefresh] = useTransition();
  const [form, setForm] = useState<{ mode: "create" } | { mode: "edit"; item: CardItem } | null>(null);
  const [deleting, setDeleting] = useState<CardItem | null>(null);

  const refresh = () => startRefresh(() => router.refresh());

  /** Goals: save the whole list. updateTag in the action refreshes the page. */
  const saveList = async (next: CardItem[] | "") => {
    const value =
      next === "" ? "" : next.map((item) => ({ id: String(item.id), ...toFormFields(item.values) }));
    return savePageContent([{ key: listKey!, value }]);
  };

  const run = async (id: CardItem["id"] | "new", task: () => Promise<ApiResult>, success?: string) => {
    setBusyId(id);
    const result = await task();
    setBusyId(null);
    if (!result.ok) {
      toast.error(result.message);
      return result;
    }
    if (success) toast.success(success);
    if (!listKey) refresh();
    return result;
  };

  /** Called by the form dialog. Returns the result so it can show field errors. */
  const submit = async (values: CardFormValues, image: File | null): Promise<ApiResult> => {
    const editing = form?.mode === "edit" ? form.item : null;

    if (listKey) {
      const next = editing
        ? items.map((it) => (it.id === editing.id ? { ...it, values } : it))
        : [...items, { id: crypto.randomUUID().replace(/-/g, "").slice(0, 12), values }];
      return run(editing?.id ?? "new", () => saveList(next), editing ? "تم حفظ البطاقة" : "تمت إضافة البطاقة");
    }

    const fields: Record<string, string | Blob> = {
      resource,
      op: editing ? "update" : "create",
      ...toFormFields(editing ? { ...editing.values, ...values } : { ...createDefaults, ...values }),
    };
    if (editing) fields.id = String(editing.id);
    if (image) fields.image = image;

    return run(
      editing?.id ?? "new",
      () => cardsApi(fields),
      editing ? `تم حفظ ${schema.singular}` : `تمت إضافة ${schema.singular}`,
    );
  };

  const remove = async (item: CardItem) => {
    const result = listKey
      ? await run(item.id, () => saveList(items.filter((it) => it.id !== item.id)))
      : await run(item.id, () => cardsApi({ resource, op: "delete", id: String(item.id) }));
    if (result.ok) toast.success(`تم حذف ${schema.singular}`);
    setDeleting(null);
  };

  const move = (id: CardItem["id"], direction: -1 | 1) => {
    const from = items.findIndex((it) => it.id === id);
    const to = from + direction;
    if (from < 0 || to < 0 || to >= items.length) return;
    const next = [...items];
    [next[from], next[to]] = [next[to], next[from]];

    void run(id, () =>
      listKey
        ? saveList(next)
        : cardsApi({ resource, op: "reorder", ids: JSON.stringify(next.map((it) => it.id)) }),
    );
  };

  const toggleHidden = (id: CardItem["id"]) => {
    const item = items.find((it) => it.id === id);
    if (!item) return;
    const visible = item.values.is_active !== false;
    void run(
      id,
      () => cardsApi({ resource, op: "update", id: String(id), ...toFormFields({ ...item.values, is_active: !visible }) }),
      visible ? "تم إخفاء المدرب عن الزوار" : "أصبح المدرب ظاهراً للزوار",
    );
  };

  const restoreDefaults = () => {
    void run("new", () => saveList(""), "تمت استعادة البطاقات الأصلية");
  };

  const value: CollectionContextValue = {
    resource,
    items,
    busyId,
    canAdd: !schema.maxItems || items.length < schema.maxItems,
    canRestoreDefaults: Boolean(listKey) && !usingDefaults,
    openCreate: () => setForm({ mode: "create" }),
    openEdit: (id) => {
      const item = items.find((it) => it.id === id);
      if (item) setForm({ mode: "edit", item });
    },
    askDelete: (id) => setDeleting(items.find((it) => it.id === id) ?? null),
    move,
    toggleHidden,
    restoreDefaults,
  };

  return (
    <CollectionContext.Provider value={value}>
      {children}
      {editMode?.editing && form && (
        <CardFormDialog
          schema={schema}
          item={form.mode === "edit" ? form.item : null}
          onSubmit={submit}
          onClose={() => setForm(null)}
        />
      )}
      {editMode?.editing && deleting && (
        <DeleteCardDialog
          singular={schema.singular}
          busy={busyId === deleting.id}
          onConfirm={() => remove(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </CollectionContext.Provider>
  );
}
