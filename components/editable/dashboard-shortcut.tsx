"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEditMode } from "./context";

/**
 * Edit mode only: a link to the dashboard form for content that isn't
 * edited in place (news, programs, projects, khawatir...).
 * "floating" sits above the edit-mode button; "inline" sits in the flow.
 */
export function DashboardShortcut({
  href,
  label,
  variant = "floating",
}: {
  href: string;
  label: string;
  variant?: "floating" | "inline";
}) {
  const editMode = useEditMode();
  if (!editMode?.editing) return null;

  return (
    <Link
      href={href}
      className={cn(
        "flex w-fit items-center gap-2 rounded-full font-sans text-sm font-bold shadow-lg",
        variant === "floating"
          ? "fixed bottom-20 left-5 z-[1000] bg-white px-4 py-2.5 text-primary ring-1 ring-primary/30 hover:bg-primary hover:text-white"
          : "mx-auto -mt-8 mb-8 bg-gray-900/90 px-4 py-2 text-white hover:bg-gray-900",
      )}
    >
      <ExternalLink className="h-4 w-4" />
      {label}
    </Link>
  );
}
