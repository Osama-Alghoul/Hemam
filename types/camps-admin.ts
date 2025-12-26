// --- Shared Localization Interfaces ---

interface LocalizedString {
  ar: string; // Arabic text
  en: string; // English text
}

// --- Nested Array Item Interfaces ---

interface CampLocation {
  id: number;
  name: LocalizedString;
  order: number;
}

interface CampLearning {
  id: number;
  title: LocalizedString;
  order: number;
}

interface CampActivity {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  order: number;
}

interface CampGalleryImage {
  id: number;
  url: string; // URL to the gallery image
  order: number;
}

// --- Main Camp Interface ---

export interface CampAdmin {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  about: LocalizedString;
  main_image: string; // URL to the main camp image
  age_range: string; // e.g., "14-17"
  start_date: string; // Date string, e.g., "2025-07-15"
  duration: number; // Duration in days (e.g., 7)
  capacity: number;
  is_open: boolean;
  status: "upcoming" | "completed" | "in-progress" | string; // Use a union type or just string
  order: number;
  locations: CampLocation[];
  learnings: CampLearning[];
  activities: CampActivity[];
  images: CampGalleryImage[];
  created_at: string; // ISO 8601 timestamp string
  updated_at: string; // ISO 8601 timestamp string
}

interface AllCampAdmin {
  id: number;
  title: string;
  description: string;
  image: string;
  age_range: string;
  start_date: string;
  duration: number;
  capacity: number;
  locations: string[];
}

export interface AllCampsAdmin {
  open: AllCampAdmin[];
  closed: AllCampAdmin[];
}