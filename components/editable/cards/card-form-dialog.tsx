"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { CARD_ICONS, CARD_ICON_NAMES } from "@/lib/card-icons";
import { ACCEPTED_IMAGE_TYPES, prepareImage } from "@/lib/prepare-image";
import type { CardFormValues } from "./card-collection";
import type { CardItem, CardSchema } from "./schemas";

// Backend limit for partner/trainer images is 2048 KB.
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

type Props = {
  schema: CardSchema;
  /** null: adding a new card. */
  item: CardItem | null;
  onSubmit: (
    values: CardFormValues,
    image: File | null,
  ) => Promise<{ ok: true } | { ok: false; message: string; errors?: Record<string, string[]> }>;
  onClose: () => void;
};

/** Backend field names → the form's field names (trainers use name_ar...). */
const ERROR_FIELD_ALIASES: Record<string, string> = { name_ar: "name", bio_ar: "bio" };

export default function CardFormDialog({ schema, item, onSubmit, onClose }: Props) {
  const isNew = item === null;
  const [values, setValues] = useState<CardFormValues>(() => {
    const initial: CardFormValues = {};
    for (const field of schema.fields) {
      if (field.type === "image") continue;
      initial[field.name] =
        item?.values[field.name] ?? (field.type === "switch" ? true : "");
    }
    return initial;
  });
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const set = (name: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors(({ [name]: _, ...rest }) => rest);
  };

  const pickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setErrors((er) => ({ ...er, image: "الصيغ المسموحة: JPG أو PNG أو WebP." }));
      return;
    }
    try {
      const prepared = await prepareImage(file, schema.imageMaxWidth ?? 1200, MAX_IMAGE_BYTES);
      if (prepared.size > MAX_IMAGE_BYTES) {
        setErrors((er) => ({ ...er, image: "الصورة كبيرة جداً، اختر صورة أصغر." }));
        return;
      }
      setImage(prepared);
      setPreview(URL.createObjectURL(prepared));
      setErrors(({ image: _, ...rest }) => rest);
    } catch {
      setErrors((er) => ({ ...er, image: "تعذّرت قراءة الصورة، جرّب صورة أخرى." }));
    }
  };

  const validate = () => {
    const found: Record<string, string> = {};
    for (const field of schema.fields) {
      if (field.type === "image") {
        if (field.required && isNew && !image) found.image = "اختر صورة.";
        continue;
      }
      const value = values[field.name];
      if (typeof value !== "string") continue;
      if (field.required && !value.trim()) {
        found[field.name] = field.type === "icon" ? "اختر أيقونة." : "هذا الحقل مطلوب.";
      } else if (field.max && value.trim().length > field.max) {
        found[field.name] = `الحد الأقصى ${field.max} حرفاً.`;
      }
    }
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!validate()) return;

    const trimmed: CardFormValues = {};
    for (const [k, v] of Object.entries(values)) trimmed[k] = typeof v === "string" ? v.trim() : v;

    setSaving(true);
    const result = await onSubmit(trimmed, image);
    setSaving(false);

    if (result.ok) {
      onClose();
      return;
    }
    const fieldErrors: Record<string, string> = {};
    for (const [name, messages] of Object.entries(result.errors ?? {})) {
      fieldErrors[ERROR_FIELD_ALIASES[name] ?? name] = messages[0];
    }
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length === 0) setFormError(result.message);
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent dir="rtl" className="max-h-[90vh] overflow-y-auto font-sans sm:max-w-lg">
        <DialogHeader className="text-right sm:text-right">
          <DialogTitle>
            {isNew ? `إضافة ${schema.singular}` : `تعديل ${schema.singular}`}
          </DialogTitle>
          <DialogDescription>
            يُحفظ التعديل فور الضغط على «حفظ» ويظهر للزوار مباشرة.
          </DialogDescription>
        </DialogHeader>

        <form id="card-form" onSubmit={submit} className="space-y-4">
          {schema.fields.map((field) => {
            const error = errors[field.name];
            const id = `card-${field.name}`;

            if (field.type === "image") {
              const src = preview ?? item?.imageUrl;
              return (
                <div key={field.name} className="space-y-2">
                  <Label>{field.label}</Label>
                  <div className="flex items-center gap-3">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-muted">
                      {src ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={src} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <Upload className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <input
                      ref={fileRef}
                      type="file"
                      accept={ACCEPTED_IMAGE_TYPES.join(",")}
                      className="hidden"
                      onChange={pickImage}
                    />
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="rounded-lg border-2 border-dashed px-4 py-2 text-sm font-bold hover:border-primary hover:text-primary"
                    >
                      {src ? "تغيير الصورة" : "اختيار صورة"}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">تُقص الصورة على شكل مربع.</p>
                  {error && <p className="text-sm text-destructive">{error}</p>}
                </div>
              );
            }

            if (field.type === "icon") {
              const current = values[field.name];
              return (
                <div key={field.name} className="space-y-2">
                  <Label>{field.label}</Label>
                  <div className="grid grid-cols-6 gap-2">
                    {CARD_ICON_NAMES.map((name) => {
                      const Icon = CARD_ICONS[name];
                      return (
                        <button
                          key={name}
                          type="button"
                          title={name}
                          onClick={() => set(field.name, name)}
                          className={cn(
                            "flex h-10 items-center justify-center rounded-lg border",
                            current === name
                              ? "border-primary bg-primary text-primary-foreground"
                              : "hover:border-primary hover:text-primary",
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </button>
                      );
                    })}
                  </div>
                  {error && <p className="text-sm text-destructive">{error}</p>}
                </div>
              );
            }

            if (field.type === "switch") {
              return (
                <div key={field.name} className="flex items-center justify-between rounded-lg border p-3">
                  <Label htmlFor={id}>{field.label}</Label>
                  <Switch
                    id={id}
                    dir="ltr"
                    checked={values[field.name] !== false}
                    onCheckedChange={(checked) => set(field.name, checked)}
                  />
                </div>
              );
            }

            const value = String(values[field.name] ?? "");
            const Control = field.type === "textarea" ? Textarea : Input;
            return (
              <div key={field.name} className="space-y-1">
                <Label htmlFor={id}>
                  {field.label}
                  {field.required && <span className="text-destructive"> *</span>}
                </Label>
                <Control
                  id={id}
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) =>
                    set(field.name, e.target.value)
                  }
                  aria-invalid={Boolean(error)}
                  rows={field.type === "textarea" ? 4 : undefined}
                />
                <div className="flex justify-between text-xs">
                  <span className="text-destructive">{error}</span>
                  {field.max && (
                    <span className={cn("text-muted-foreground", value.length > field.max && "text-destructive")}>
                      {value.length}/{field.max}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {formError && <p className="text-sm text-destructive">{formError}</p>}
        </form>

        <DialogFooter className="flex-row justify-end gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="rounded-md px-3 py-2 text-sm hover:bg-muted disabled:opacity-50"
          >
            إلغاء
          </button>
          <button
            type="submit"
            form="card-form"
            disabled={saving}
            className="flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            حفظ
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
