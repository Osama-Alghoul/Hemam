export interface KhaterPostImage {
  id: number;
  post_id: number;
  image_path: string;
  created_at?: string;
  updated_at?: string;
  url?: string; // Helper if backend returns full URL
}

export interface KhaterCategory {
  id: number;
  name: string;
  description: string | null;
}

export interface KhaterPost {
  id: number;
  title: string;
  excerpt: string | null;
  date: string; // Formatted date string from resource
  images: KhaterPostImage[];
}

export interface KhaterCategoryAdmin {
  id: number;
  name: string;
  slug?: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface KhaterPostAdmin {
  id: number;
  khater_category_id: number;
  category?: KhaterCategoryAdmin;
  title: string;
  excerpt: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at?: string;
  updated_at?: string;
  // images are NOT returned by the list endpoint
}
