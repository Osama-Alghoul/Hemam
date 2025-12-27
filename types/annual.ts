interface AnnualProgram {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface AnnualProgramsProps {
  data: AnnualProgram[];
}

export interface AnnualProgramsID {
  data: {
    id: number;
    title: string;
    description: string;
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
