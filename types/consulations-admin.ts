export interface Consultation {
  id: number;
  name: string;
  whatsapp: string;
  consultation_type: string;
  consultation_details: string;
  notes: string;
  status: string;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}
