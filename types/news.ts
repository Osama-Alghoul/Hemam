export interface NewsItem {
  id: number;
  title: string;
  description: string;
  image: string | null;
  image_url: string | null;
  published_at: string | null;
  button_text?: string | null;
  button_link?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface NewsItemAdmin extends NewsItem {
  // is_published: boolean; // Not present in backend model, removed to avoid confusion
}
