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