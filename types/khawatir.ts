export interface KhaterCategory {
  id: number;
  name: string;
  description: string | null;
}

export interface KhaterPostImage {
  id: number;
  post_id: number;
  url: string;
}

export interface KhaterPost {
  id: number;
  title: {
    ar: string;
    en: string;
  };
  excerpt: {
    ar: string;
    en: string;
  } | null;
  date: string | null;
  images: KhaterPostImage[];
}

export interface KhaterCategoryAdmin extends KhaterCategory {
  is_active: boolean;
  created_at?: string;
}

export interface KhaterPostAdmin {
  id: number;
  khater_category_id: number;
  category?: KhaterCategory;
  title: {
    ar: string;
    en: string;
  };
  excerpt: {
    ar: string;
    en: string;
  } | null;
  is_published: boolean;
  published_at: string | null;
  images?: KhaterPostImage[];
}
