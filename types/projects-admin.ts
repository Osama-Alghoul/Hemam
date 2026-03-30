interface ProjectImage {
  id: number;
  project_id: number;
  image: string; // URL to the image
  order: number;
  created_at: string; // Timestamp string
}

interface ProjectTitle {
  ar: string; // Arabic title
  en: string; // English title
}

interface ProjectDescription {
  ar: string; // Arabic description
  en: string; // English description
}

export interface Project {
  id: number;
  title: ProjectTitle;
  description: ProjectDescription;
  order: number;
  is_active: boolean;
  created_at: string; // Timestamp string
  updated_at: string; // Timestamp string
  images: ProjectImage[];
}

export type ProjectsArray = Project[];
