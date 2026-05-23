// POST /api/admin/goals
export interface AdminGoalPayload {
  text: string;
}

export interface AdminGoalResponse {
  success: boolean;
  message: string;
  data: {
    text: string;
    order_index: number;
    id: number;
    created_at: string;
    updated_at: string;
  };
}

// GET /api/admin/goals
export interface AdminGoals {
  success: boolean;
  data: {
    id: number;
    text: string;
    order_index: number;
    created_at: string;
    updated_at: string;
  };
}

// DELETE /api/admin/goals/{id}
export interface AdminGoalDelete {
  success: boolean;
  message: string;
}

// PUT /api/admin/goals/{id}
export interface AdminGoalUpdate {
  success: boolean;
  message: string;
  data: {
    text: string;
    order_index: number;
    id: number;
    created_at: string;
    updated_at: string;
  };
}

// GET /api/v1/goals, for guest users
export interface GoalsGuestResponse {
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
