"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, RotateCcw, Upload } from "lucide-react";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { savePageContent } from "@/app/actions/page-content";

type Props = {
  k: string;
  label: string;
  currentSrc: string;
  hasSaved: boolean;
  maxWidth: number;
  onClose: () => void;
};

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
// The upload goes through the site's server, which (on Vercel) refuses
// request bodies over 4.5MB; stay well under it.
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

/**
 * Scales a photo down in the browser before uploading, so big phone photos
 * stay small. PNG and WebP keep their format (logos need transparency).
 */
async function prepareImage(file: File, maxWidth: number): Promise<File> {
  const bitmap = await createImageBitmap(file);
  if (bitmap.width <= maxWidth && file.size <= MAX_UPLOAD_BYTES / 2) {
    bitmap.close();
    return file;
  }

  const scale = Math.min(1, maxWidth / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const type = file.type === "image/png" || file.type === "image/webp" ? file.type : "image/jpeg";
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, 0.85),
  );
  if (!blob) return file;

  const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
  const base = file.name.replace(/\.[^.]+$/, "") || "image";
  return new File([blob], `${base}.${ext}`, { type });
}

/** Saves immediately, unlike text and links (those wait for the save bar). */
export default function ImageEditorDialog({
  k,
  label,
  currentSrc,
  hasSaved,
  maxWidth,
  onClose,
}: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [isRefreshing, startRefresh] = useTransition();

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = "";
    if (!picked) return;
    setError(null);

    if (!ACCEPTED.includes(picked.type)) {
      setError("الصيغ المسموحة: JPG أو PNG أو WebP.");
      return;
    }

    try {
      const prepared = await prepareImage(picked, maxWidth);
      if (prepared.size > MAX_UPLOAD_BYTES) {
        setError("الصورة كبيرة جداً، اختر صورة أصغر.");
        return;
      }
      setFile(prepared);
      setPreview(URL.createObjectURL(prepared));
    } catch {
      setError("تعذّرت قراءة الصورة، جرّب صورة أخرى.");
    }
  };

  const upload = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const body = new FormData();
      body.append("key", k);
      body.append("image", file);
      const res = await fetch("/api/admin/content/image", { method: "POST", body });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const first = json?.errors ? (Object.values(json.errors).flat()[0] as string) : null;
        setError(first || json?.message || "تعذّر رفع الصورة.");
        return;
      }
      toast.success("تم حفظ الصورة");
      startRefresh(() => router.refresh());
      onClose();
    } catch {
      setError("تعذّر الاتصال بالخادم، حاول مرة أخرى.");
    } finally {
      setBusy(false);
    }
  };

  const restore = async () => {
    setBusy(true);
    setError(null);
    const result = await savePageContent([{ key: k, value: "" }]);
    setBusy(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    toast.success("تمت استعادة الصورة الأصلية");
    onClose();
  };

  const working = busy || isRefreshing;

  return (
    <Dialog open onOpenChange={(open) => !open && !working && onClose()}>
      <DialogContent dir="rtl" className="font-sans sm:max-w-md">
        <DialogHeader className="text-right sm:text-right">
          <DialogTitle>تغيير {label}</DialogTitle>
          <DialogDescription>
            تُحفظ الصورة فور الضغط على «حفظ الصورة» وتظهر للزوار مباشرة.
          </DialogDescription>
        </DialogHeader>

        <div className="flex min-h-40 items-center justify-center overflow-hidden rounded-lg border bg-[repeating-conic-gradient(#f1f5f9_0_25%,white_0_50%)] bg-[length:20px_20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview ?? currentSrc}
            alt={label}
            className="max-h-64 max-w-full object-contain"
          />
        </div>
        <p className="-mt-2 text-center text-xs text-muted-foreground">
          {preview ? "الصورة الجديدة (لم تُحفظ بعد)" : "الصورة الحالية"}
        </p>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(",")}
          className="hidden"
          onChange={onPick}
        />
        <button
          type="button"
          disabled={working}
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-3 text-sm font-bold hover:border-primary hover:text-primary disabled:opacity-50"
        >
          <Upload className="h-4 w-4" />
          {file ? "اختيار صورة أخرى" : "اختيار صورة من الجهاز"}
        </button>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <DialogFooter className="flex-row items-center justify-between gap-2 sm:justify-between">
          {hasSaved ? (
            <button
              type="button"
              disabled={working}
              onClick={restore}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground disabled:opacity-50"
            >
              <RotateCcw className="h-3 w-3" />
              استعادة الصورة الأصلية
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={working}
              onClick={onClose}
              className="rounded-md px-3 py-2 text-sm hover:bg-muted disabled:opacity-50"
            >
              إلغاء
            </button>
            <button
              type="button"
              disabled={!file || working}
              onClick={upload}
              className="flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {working && <Loader2 className="h-4 w-4 animate-spin" />}
              حفظ الصورة
            </button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
