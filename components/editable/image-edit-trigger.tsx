"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEditMode } from "./context";

const ImageEditorDialog = dynamic(() => import("./image-editor-dialog"), {
  ssr: false,
});

type Props = {
  k: string;
  label: string;
  currentSrc: string;
  hasSaved: boolean;
  layout: "inline" | "block";
  maxWidth: number;
  children: React.ReactNode;
};

/** Edit mode: outlines the image and adds a "تغيير الصورة" button over it. */
export function ImageEditTrigger({
  k,
  label,
  currentSrc,
  hasSaved,
  layout,
  maxWidth,
  children,
}: Props) {
  const editMode = useEditMode();
  const [open, setOpen] = useState(false);

  if (!editMode?.editing) return <>{children}</>;

  const Wrapper = layout === "block" ? "div" : "span";

  return (
    <Wrapper
      className={cn(
        "relative outline-2 outline-dashed outline-primary/40 hover:outline-primary",
        layout === "block" ? "block -outline-offset-4" : "inline-block outline-offset-4 rounded-sm",
      )}
    >
      {children}
      <button
        type="button"
        onClick={(e) => {
          // The image may sit inside a link (the navbar logo).
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className={cn(
          "absolute z-20 flex items-center gap-1.5 rounded-full bg-gray-900/85 font-sans font-bold text-white shadow-lg hover:bg-gray-900",
          layout === "block"
            ? "top-4 left-4 px-4 py-2 text-sm"
            : "-bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 text-xs",
        )}
      >
        <ImageIcon className={layout === "block" ? "h-4 w-4" : "h-3 w-3"} />
        {layout === "block" ? `تغيير ${label}` : "تغيير"}
      </button>
      {open && (
        <ImageEditorDialog
          k={k}
          label={label}
          currentSrc={currentSrc}
          hasSaved={hasSaved}
          maxWidth={maxWidth}
          onClose={() => setOpen(false)}
        />
      )}
    </Wrapper>
  );
}
