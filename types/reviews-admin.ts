export interface ReviewAdmin {
  id: number;
  person_name: string;
  activity: {
    id: number;
    title: {
      ar: string;
      en: string;
    } | null;
  };
  rating: number;
  comment: string | null;
  is_published: boolean;
  created_at: string;
}
