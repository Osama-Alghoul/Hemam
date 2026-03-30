export interface JoinForm {
  full_name: string;
  age: number;
  phone: string;
  email: string;
  residence: string;
  gender: 'male' | 'female' | string; // Assuming 'male' is one of the possible values, but adding 'string' for flexibility
  qualification: 'bachelor' | string;
  qualification_other: string | "";
  specialization: string; // "تكنولوجيا المعلومات"
  experience_years: number;
  program_name: string; // "برنامج القيادة الشبابية"
  social_links: {
    facebook: string; // "facebook.com/ahmad"
    instagram: string; // "@ahmad"
  };
  has_previous_courses: boolean;
  courses_description: string; // "دورة في القيادة..."
  course_outcomes: string; // "تطوير مهارات القيادة..."
  about_me: string; // "أنا مدرب شغوف..."
  training_fields: string[]; // e.g., ["leadership", "management"]
  training_field_other: string | "";
}