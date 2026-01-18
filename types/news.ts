export interface NewsItem {
  id: number;
  title: string;
  content: string;
  image: string | null;
  published_at: string | null;
  action_text?: string | null;
  action_url?: string | null;
  created_at?: string;
}

export interface NewsItemAdmin extends NewsItem {
  is_published: boolean;
}
