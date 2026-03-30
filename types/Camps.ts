// Interface for a single camp, regardless of its status
export interface Camp {
  id: number;
  title: string;
  description: string;
  image: string; // URL for the camp image
  age_range: string; // e.g., "14-17"
  start_date: string; // ISO-like date string, e.g., "2025-07-15"
  duration: number; // Duration in days
  capacity: number; // Maximum number of participants
  locations: string[]; // Array of location names, e.g., ["القدس", "رام الله"]
}

// Interface for the complete API response structure
export interface CampsApiResponse {
  open: Camp[]; // Array of currently open/active camps
  closed: Camp[]; // Array of closed/past camps
}

// Interface for a specific activity
interface CampActivity {
  title: string;
  description: string;
}

// Interface for the nested 'info' object containing key details
interface CampInfo {
  start_date: string; // e.g., "2025-07-15"
  locations: string[]; // e.g., ["القدس", "رام الله"]
  capacity: number;
  duration: number; // Duration in days
  age_range: string; // e.g., "14-17"
}

// Interface for the main camp details object
interface CampDetails {
  id: number;
  title: string;
  main_image: string; // Main image URL
  info: CampInfo;
  about: string; // General description
  learnings: string[]; // List of skills/learnings
  activities: CampActivity[]; // Array of structured activities
  images: string[]; // Array of gallery image URLs
}

// Interface for the complete API response
export interface CampDetailsProps {
  data: CampDetails;
}