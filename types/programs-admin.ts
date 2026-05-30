export interface ProgramAdmin {
  // Api response as { data {ProgramAdmin}}
  id: number;
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  image: string;
  isOpen?: boolean;
  applicationDeadline?: string;
  duration?: string;
  capacity?: string;
  order?: number;
  history: history[] | [];
  season: string;
  form_url?: string;
  formUrl?: string;
}

interface history {
  id: number;
  year: number | string;
  images: { id: number; image: string }[];
  achievements: string[];
}

export interface ProgramAdminAll {
  // Api response as { data [ProgramAdminAll]}
  id: number;
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  image: string;
  form_url: string;
  formUrl?: string;
  is_open: boolean;
  season: string;
}
