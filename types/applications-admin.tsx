export interface AdminApplicationsProps {
  id: number;
  full_name: string;
  age: number;
  phone: string;
  email: string;
  residence: string;
  gender: string;
  qualification: string;
  qualification_other: string | null;
  specialization: string;
  experience_years: number;
  program_name: string;
  social_links: {
    facebook: string;
    instagram: string;
  };
  has_previous_courses: boolean;
  courses_description: string;
  course_outcomes: string;
  about_me: string;
  training_fields: [string, string];
  training_field_other: string | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}
