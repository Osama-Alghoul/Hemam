interface AnnualProgram {
  id: number;
  title: LocalizedString | string;
  description: LocalizedString | string;
  image: string;
}

export interface AnnualProgramsProps {
  data: AnnualProgram[];
}

export type LocalizedString = {
  ar: string;
  en: string;
};

export interface AnnualProgramsID {
  data: {
    id: number;
    title: LocalizedString | string;
    description: LocalizedString | string;
    image: string;
    isOpen: boolean;
    applicationDeadline: string;
    duration: string;
    capacity: string;
    history: {
      year: number;
      image: string;
      achievements: string[];
    }[];
  };
}
