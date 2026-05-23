// About Section types - for managing editable content on the about page

// POST /api/admin/about-sections
export interface AdminAboutSectionPayload {
  title: string;
  content: string;
}

export interface AdminAboutSectionResponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    title: string;
    content: string;
    order_index: number;
    created_at: string;
    updated_at: string;
  };
}

// GET /api/admin/about-sections
export interface AdminAboutSections {
  success: boolean;
  data: {
    id: number;
    title: string;
    content: string;
    order_index: number;
    created_at: string;
    updated_at: string;
  }[];
}

// DELETE /api/admin/about-sections/{id}
export interface AdminAboutSectionDelete {
  success: boolean;
  message: string;
}

// PUT /api/admin/about-sections/{id}
export interface AdminAboutSectionUpdate {
  success: boolean;
  message: string;
  data: {
    id: number;
    title: string;
    content: string;
    order_index: number;
    created_at: string;
    updated_at: string;
  };
}

// GET /api/v1/about-sections, for guest users
export interface AboutSectionsGuestResponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    text: string;
    order_index: number;
    created_at: string;
    updated_at: string;
  }[];
}

export interface AboutSection {
  id: number;
  text: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}
