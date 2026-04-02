export type LocalizedString = {
  ar: string;
  en: string;
};

export interface SearchHistory {
  id: number;
  year: number;
  achievements: (string | null)[];
  images: {
    id: number;
    image: string;
  }[];
}

export interface Activity {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  carousel: string[];
  isOpen: boolean;
  season: string;
  applicationDeadline: string;
  duration: string;
  capacity: string;
  history: SearchHistory[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  images: string[];
}

export interface Search {
  query: string;
  total_results: number;
  activities: Activity[];
  projects: Project[];
}
