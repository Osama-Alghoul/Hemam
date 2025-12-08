interface AnnualProgram {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface AnnualProgramsProps {
  data: AnnualProgram[];
}