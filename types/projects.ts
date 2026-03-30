interface Projects {
  id: number;
  title: string;
  description: string;
  images: [string];
}

export interface ProjectsProps {
  data: Projects[];
}