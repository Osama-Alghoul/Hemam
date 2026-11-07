"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useEditMode } from "./context";
import { isAllowedUrl, type LinkValue } from "./values";
import type { EditableLinkClientProps } from "./editable-link-client";

type Props = EditableLinkClientProps & {
  shown: LinkValue;
  isDirty: boolean;
  children: React.ReactNode;
};

const same = (a: LinkValue, b: LinkValue) =>
  a.label.trim() === b.label.trim() && a.url.trim() === b.url.trim();

/** Edit-mode wrapper around a link: click opens a popover with label + URL. */
export default function LinkEditor({
  k,
  value,
  fallback,
  hasSaved,
  hideLabel,
  ariaLabel,
  shown,
  isDirty,
  children,
}: Props) {
  const editMode = useEditMode()!;
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState(shown.label);
  const [url, setUrl] = useState(shown.url);
  const [error, setError] = useState<string | null>(null);

  const onOpenChange = (next: boolean) => {
    if (next) {
      setLabel(shown.label);
      setUrl(shown.url);
      setError(null);
    }
    setOpen(next);
  };

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    const next = { label: hideLabel ? "" : label.trim(), url: url.trim() };

    if (!hideLabel && !next.label) return setError("نص الرابط مطلوب.");
    if (!isAllowedUrl(next.url)) {
      return setError(
        "الرابط غير صحيح. استخدم رابطاً يبدأ بـ https:// أو مساراً داخلياً مثل /programs.",
      );
    }

    // Back to what's saved: no change. Back to the default while nothing is
    // saved: no change either.
    if (same(next, value)) editMode.setDraft(k, null);
    else if (!hasSaved && same(next, fallback)) editMode.setDraft(k, null);
    else editMode.setDraft(k, next);
    setOpen(false);
  };

  const restoreDefault = () => {
    editMode.setDraft(k, hasSaved ? "" : null);
    setOpen(false);
  };

  const canRestore = hasSaved || isDirty;

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <span
          role="button"
          tabIndex={0}
          title="اضغط لتعديل الرابط"
          className={cn(
            "inline-flex cursor-pointer rounded-sm outline-2 outline-dashed outline-offset-4 transition-[outline-color] hover:outline-primary",
            isDirty ? "outline-amber-500" : "outline-primary/40",
          )}
          onClick={(e) => e.preventDefault()}
        >
          {children}
        </span>
      </PopoverTrigger>
      <PopoverContent dir="rtl" className="w-80 font-sans" align="center">
        <form onSubmit={apply} className="space-y-3">
          <p className="text-sm font-bold">
            {hideLabel ? `تعديل الرابط${ariaLabel ? `: ${ariaLabel}` : ""}` : "تعديل الرابط"}
          </p>

          {!hideLabel && (
            <div className="space-y-1">
              <Label htmlFor={`${k}-label`}>النص</Label>
              <Input
                id={`${k}-label`}
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                autoFocus
              />
            </div>
          )}

          <div className="space-y-1">
            <Label htmlFor={`${k}-url`}>الرابط</Label>
            <Input
              id={`${k}-url`}
              dir="ltr"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="/programs أو https://..."
              autoFocus={hideLabel}
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex items-center justify-between gap-2 pt-1">
            {canRestore ? (
              <button
                type="button"
                onClick={restoreDefault}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3" />
                الرابط الأصلي
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-1.5 text-sm hover:bg-muted"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="rounded-md bg-primary px-3 py-1.5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
              >
                تطبيق
              </button>
            </div>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}
