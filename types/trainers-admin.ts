interface MultilingualText {
  ar: string;
  en: string;
}

export interface Trainer {
  id: number;
  name: MultilingualText;
  bio: MultilingualText;
  image: string;
  order: number;
  is_active: boolean;
  created_at: string; // Use Date if you plan to parse these strings later
  updated_at: string;
}