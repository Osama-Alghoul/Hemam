export interface AnnualProgramAdmin {
  id: number;
  title: string;
  description: string;
  image: string;
  isOpen: boolean;
  applicationDeadline: string;
  duration: string;
  capacity: string;
  history: history[] | [];
}

interface history {
  year: number;
  image: string;
  achievements: string[];
}
