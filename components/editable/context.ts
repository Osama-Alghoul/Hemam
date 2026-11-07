"use client";

import { createContext, useContext } from "react";
import type { LinkValue } from "./values";

// Kept tiny on purpose: client components that also render for visitors
// (the navbar's links) import this file, never the provider or the editors.

/**
 * An unsaved edit. "" means "restore the default" (the backend deletes the
 * saved value); a string is new text; a LinkValue is a new link.
 */
export type Draft = string | LinkValue;

export type EditModeContextValue = {
  editing: boolean;
  drafts: Record<string, Draft>;
  /** Pass null when the value is back to what is saved. */
  setDraft: (key: string, value: Draft | null) => void;
  /** Bumped on save/discard so editable elements remount with fresh values. */
  version: number;
};

export const EditModeContext = createContext<EditModeContextValue | null>(null);

/** null for visitors (no provider is rendered for them). */
export function useEditMode() {
  return useContext(EditModeContext);
}
