export interface AnnualProgramAdmin {
  id: number;
  title: string;
  description: string;
  image: string;
  is_open?: boolean;
  isOpen?: boolean;
  applicationDeadline?: string;
  duration?: string;
  capacity?: string;
  order?: number;
  history: history[] | [];
}

interface history {
  year: number | string;
  image: string;
  achievements: string[];
}
