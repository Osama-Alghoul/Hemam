// Plain module (no "use client"): server sections and client editors both
// import these.

export type CardResource = "goals" | "aboutGoals" | "statistics" | "partners" | "trainers";

export type CardField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "icon" | "image" | "switch";
  required?: boolean;
  max?: number;
  placeholder?: string;
};

export type CardSchema = {
  /** "بطاقة", "إحصائية"... used in buttons and confirmations. */
  singular: string;
  fields: CardField[];
  maxItems?: number;
  /** Uploads are shrunk in the browser to this width first. */
  imageMaxWidth?: number;
};

/** One card as the editor sees it. `values` are the form fields. */
export type CardItem = {
  id: string | number;
  values: Record<string, string | boolean>;
  imageUrl?: string;
  /** Hidden trainer: only shown (faded) in edit mode. */
  hidden?: boolean;
};

/**
 * Mirrors the backend rules: config/page_content.php for goals, and the
 * Statistics/Partner/Trainer controllers for the rest.
 */
export const CARD_SCHEMAS: Record<CardResource, CardSchema> = {
  goals: {
    singular: "بطاقة",
    maxItems: 12,
    fields: [
      { name: "icon", label: "الأيقونة", type: "icon" },
      { name: "title", label: "العنوان", type: "text", required: true, max: 80 },
      { name: "description", label: "الوصف", type: "textarea", max: 300 },
    ],
  },
  // The about page's numbered goals: the backend `goals` table.
  aboutGoals: {
    singular: "هدف",
    fields: [
      { name: "text", label: "نص الهدف", type: "textarea", required: true, max: 1000 },
    ],
  },
  statistics: {
    singular: "إحصائية",
    maxItems: 4,
    fields: [
      { name: "icon_name", label: "الأيقونة", type: "icon", required: true },
      { name: "count", label: "الرقم", type: "text", required: true, max: 50, placeholder: "مثال: +500" },
      { name: "title", label: "الوصف", type: "text", required: true, max: 255, placeholder: "مثال: مستفيد" },
    ],
  },
  partners: {
    singular: "شريك",
    imageMaxWidth: 800,
    fields: [
      { name: "image", label: "الشعار", type: "image", required: true },
      { name: "name", label: "اسم الشريك (اختياري)", type: "text", max: 150 },
    ],
  },
  trainers: {
    singular: "مدرب",
    imageMaxWidth: 800,
    fields: [
      { name: "image", label: "الصورة", type: "image", required: true },
      { name: "name", label: "الاسم", type: "text", required: true, max: 100 },
      { name: "bio", label: "نبذة", type: "textarea" },
      { name: "is_active", label: "ظاهر للزوار", type: "switch" },
    ],
  },
};

/** The page_contents key of a list-type resource (saved as one value). */
export const LIST_CONTENT_KEYS: Partial<Record<CardResource, string>> = {
  goals: "home.goals.cards",
};
