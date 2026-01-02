export interface AnnualProgramAdmin {
  // Api response as { data {AnnualProgramAdmin}}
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
}

interface history {
  id: number;
  year: number | string;
  images: { id: number; image: string }[];
  achievements: string[];
}

export interface AnnualProgramAdminAll {
  // Api response as { data [AnnualProgramAdminAll]}
  id: number;
  title: string;
  description: string;
  image: string;
  is_open: boolean;
}
