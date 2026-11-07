"use client";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEditMode } from "../context";
import { CARD_SCHEMAS } from "./schemas";
import { useCardCollection } from "./card-collection";

/** Renders its children only while edit mode is on. */
export function EditOnly({ children }: { children: React.ReactNode }) {
  const editMode = useEditMode();
  return editMode?.editing ? <>{children}</> : null;
}

/** The opposite: hidden while edit mode is on. */
export function ViewOnly({ children }: { children: React.ReactNode }) {
  const editMode = useEditMode();
  return editMode?.editing ? null : <>{children}</>;
}

const toolButton =
  "flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/20 disabled:opacity-30 disabled:hover:bg-transparent";

/**
 * Wraps one card. In edit mode it gets a toolbar: edit, move earlier /
 * later (RTL: earlier is to the right), hide (trainers) and delete.
 * `toolbar="side"` puts it at the row's end instead of on top, for
 * one-line rows (the about page's goals).
 */
export function CardControls({
  id,
  children,
  className,
  toolbar = "top",
}: {
  id: string | number;
  children: React.ReactNode;
  className?: string;
  toolbar?: "top" | "side";
}) {
  const editMode = useEditMode();
  const collection = useCardCollection();
  if (!editMode?.editing || !collection) return <>{children}</>;

  const { items, busyId, resource } = collection;
  const index = items.findIndex((it) => it.id === id);
  const item = items[index];
  const busy = busyId !== null;
  const hidden = item?.hidden ?? false;
  const canHide = resource === "trainers";

  // Clicks on the toolbar must not reach the card (trainer cards open a modal).
  const stop = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      className={cn(
        // Outline and toolbar stay inside the card: carousels clip their slides.
        "relative h-full rounded-3xl outline-2 outline-dashed -outline-offset-2 outline-primary/50",
        toolbar === "side" && "py-2 pr-2 pl-44",
        className,
      )}
    >
      <div className={cn("h-full", hidden && "opacity-40 grayscale")}>{children}</div>

      {hidden && (
        <span className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gray-900/80 px-2 py-0.5 font-sans text-xs text-white">
          مخفي عن الزوار
        </span>
      )}

      <div
        dir="rtl"
        onClick={stop}
        onPointerDown={(e) => e.stopPropagation()}
        className={cn(
          "absolute z-20 flex items-center gap-0.5 rounded-full bg-gray-900/90 px-1 py-0.5 text-white shadow-lg",
          toolbar === "side" ? "left-2 top-1/2 -translate-y-1/2" : "top-2 left-1/2 -translate-x-1/2",
        )}
      >
        {busyId === id ? (
          <Loader2 className="m-1.5 h-4 w-4 animate-spin" />
        ) : (
          <>
            <button type="button" title="تعديل" disabled={busy} onClick={(e) => { stop(e); collection.openEdit(id); }} className={toolButton}>
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button type="button" title="نقل للأمام" disabled={busy || index <= 0} onClick={(e) => { stop(e); collection.move(id, -1); }} className={toolButton}>
              <ChevronRight className="h-4 w-4" />
            </button>
            <button type="button" title="نقل للخلف" disabled={busy || index >= items.length - 1} onClick={(e) => { stop(e); collection.move(id, 1); }} className={toolButton}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            {canHide && (
              <button type="button" title={hidden ? "إظهار للزوار" : "إخفاء عن الزوار"} disabled={busy} onClick={(e) => { stop(e); collection.toggleHidden(id); }} className={toolButton}>
                {hidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </button>
            )}
            <button type="button" title="حذف" disabled={busy} onClick={(e) => { stop(e); collection.askDelete(id); }} className={cn(toolButton, "hover:bg-red-500/80")}>
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/** The "+ إضافة" tile at the end of a section (edit mode only). */
export function AddCardTile({ className }: { className?: string }) {
  const editMode = useEditMode();
  const collection = useCardCollection();
  if (!editMode?.editing || !collection) return null;

  const schema = CARD_SCHEMAS[collection.resource];
  const busy = collection.busyId !== null;

  return (
    <div className={cn("flex h-full min-h-40 flex-col items-center justify-center gap-2 font-sans", className)}>
      {collection.canAdd ? (
        <button
          type="button"
          disabled={busy}
          onClick={collection.openCreate}
          className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-primary/40 text-primary hover:border-primary hover:bg-primary/5 disabled:opacity-50"
        >
          {collection.busyId === "new" ? <Loader2 className="h-6 w-6 animate-spin" /> : <Plus className="h-6 w-6" />}
          <span className="font-bold">إضافة {schema.singular}</span>
        </button>
      ) : (
        <p className="rounded-3xl border-2 border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
          الحد الأقصى {schema.maxItems} — احذف واحدة لإضافة غيرها
        </p>
      )}
      {collection.canRestoreDefaults && (
        <button
          type="button"
          disabled={busy}
          onClick={collection.restoreDefaults}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground disabled:opacity-50"
        >
          <RotateCcw className="h-3 w-3" />
          استعادة البطاقات الأصلية
        </button>
      )}
    </div>
  );
}
