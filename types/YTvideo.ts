// GET /api/v1/video
export interface YTvideo {
  success: boolean;
  message: string;
  data: {
    video_url: string;
  };
}

// POST /api/admin/video
export interface YTvideoPOSTbody {
  video_url: string;
}

export interface YTvideoPOSTresponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    video_url: string;
    updated_at: string;
    created_at: string;
  };
}

// GET /api/admin/video
export interface YTvideoGETresponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    video_url: string;
    updated_at: string;
    created_at: string;
  };
}

// DELETE /api/admin/video
export interface YTvideoDELETEresponse {
  success: boolean;
  message: string;
}
