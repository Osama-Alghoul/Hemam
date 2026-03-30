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
    carousel: string[];
    isOpen: boolean;
    applicationDeadline: string;
    duration: string;
    capacity: string;
    history: {
      id: number;
      year: number;
      achievements: string[];
      images: {
        id: number;
        image: string;
      }[];
    }[];
  };
}
