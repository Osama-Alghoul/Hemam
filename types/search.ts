export interface Search {
  query: string;
  total_results: number;
  annual_programs: [
    {
      id: number;
      title: string;
      description: string;
      image: string;
      isOpen: boolean;
      applicationDeadline: string;
      duration: string;
      capacity: string;
      history: [
        {
          year: number;
          image: string;
          achievements: string[];
        }
      ];
    }
  ];
  projects: [
    {
      id: number;
      title: string;
      description: string;
      images: string[];
    }
  ];
  camps: [
    {
      id: number;
      title: string;
      description: string;
      image: string;
      age_range: string;
      start_date: string;
      duration: number;
      capacity: number;
      locations: string[];
    }
  ];
}
