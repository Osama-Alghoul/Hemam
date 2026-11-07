"use client";

import { Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function DeleteCardDialog({
  singular,
  busy,
  onConfirm,
  onClose,
}: {
  singular: string;
  busy: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <AlertDialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <AlertDialogContent dir="rtl" className="font-sans">
        <AlertDialogHeader className="text-right sm:text-right">
          <AlertDialogTitle>حذف {singular}؟</AlertDialogTitle>
          <AlertDialogDescription>
            سيختفي من الموقع فوراً، ولا يمكن التراجع عن الحذف.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row justify-end gap-2">
          <AlertDialogCancel disabled={busy}>إلغاء</AlertDialogCancel>
          {/* A plain button: AlertDialogAction would close before the delete finishes. */}
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="flex items-center gap-1.5 rounded-md bg-destructive px-4 py-2 text-sm font-bold text-white hover:bg-destructive/90 disabled:opacity-50"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            حذف
          </button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
