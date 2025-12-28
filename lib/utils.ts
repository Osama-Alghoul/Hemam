import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getLocalizedContent = (content: any) => {
  if (typeof content === "object" && content !== null && "ar" in content) {
    return content.ar;
  }
  return content;
};
