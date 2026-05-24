// GET /api/admin/statistics/icons
export interface AdminStatisticsIcons {
  success: boolean;
  icons: string[];
}

// POST /api/admin/statistics
export interface AdminStatisticsPostRequest {
  title: string;
  count: string;
  icon_name: string;
}

export interface AdminStatisticsPostBody {
  title: string;
    count: string;
    icon_name: string;
}

export interface AdminStatisticsAddResponse {
  success: boolean;
  message: string;
  data: {
    title: string;
    count: string;
    icon_name: string;
    id: number;
  };
}

export interface AdminStatisticsAddBody {
  title: string;
  count: string;
  icon_name: string;
}

// DELETE /api/admin/statistics/{id}
export interface AdminStatisticsDeleteResponse {
  success: boolean;
  message: string;
}

// PUT /api/admin/statistics/{id}
export interface AdminStatisticsUpdateResponse {
  success: boolean;
  message: string;
  data: {
    title: string;
    count: string;
    icon_name: string;
    id: number;
    created_at: string;
    updated_at: string;
  };
}

export interface AdminStatisticsUpdateBody {
  title: string;
  count: string;
  icon_name: string;
}

// GET /api/v1/statistics , For Guest users
export interface StatisticsResponse {
  success: boolean;
  data: {
    id: number;
    title: string;
    count: string;
    icon_name: string;
    created_at: string;
    updated_at: string;
  }[];
}
