// POST /api/admin/partners
/*Body
name: string
image: file
order_index: number
*/

export interface PartnersPOSTresponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    name: string;
    image_url: string;
    order_index: number;
  };
}

// DELETE /api/admin/partners/{id}
export interface PartnersDELETEresponse {
  success: boolean;
  message: string;
}

// GET /api/admin/partners
export interface PartnersGETresponse {
  success: boolean;
  data: {
    id: number;
    name: string;
    image_url: string;
    order_index: number;
  }[];
}

// GET /api/v1/partners
export interface PartnersGuestResponse {
  success: boolean;
  data: {
    id: number;
    name: string;
    image_url: string;
  }[];
}
