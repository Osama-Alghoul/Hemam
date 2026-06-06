// Admin API helper functions

const API_BASE = process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

function getAuthHeaders() {
  return {
    "Content-Type": "application/json",
  };
}

export async function adminFetch(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  if (response.status === 401) {
    throw new Error("Unauthorized");
  }

  return response;
}

// Dashboard
export async function getDashboard() {
  const res = await adminFetch("/api/admin/dashboard", {
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });
  return res.json();
}

// Annual Programs
export async function getPrograms() {
  const res = await adminFetch("/api/admin/activities", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function getProgram(id: number) {
  const res = await adminFetch(`/api/admin/activities/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

// lib/admin-api
export async function createProgram(data: any) {
  // Do NOT set "Content-Type" header here manually.
  // The browser automatically sets "multipart/form-data; boundary=----"
  const res = await fetch(`${API_BASE}/api/admin/activities`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: data,
  });
  return res.json();
}

export async function updateProgram(id: number, data: any) {
  const isFormData = data instanceof FormData;

  const res = await fetch(`${API_BASE}/api/admin/activities/${id}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
    },
    body: isFormData ? data : JSON.stringify(data),
  });
  return res.json();
}

export async function deleteProgram(id: number) {
  const res = await adminFetch(`/api/admin/activities/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Projects
export async function getProjects() {
  const res = await adminFetch("/api/admin/projects", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function createProject(data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/projects`, {
    method: "POST",
    body: data,
  });
  return res.json();
}

export async function updateProject(id: number, data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/projects/${id}`, {
    method: "POST",
    body: data,
  });
  return res.json();
}

export async function deleteProject(id: number) {
  const res = await adminFetch(`/api/admin/projects/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Camps
export async function getCamps() {
  const res = await adminFetch("/api/admin/camps", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function getCamp(id: number) {
  const res = await adminFetch(`/api/admin/camps/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function createCamp(data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/camps`, {
    method: "POST",
    body: data,
  });
  return res.json();
}

export async function updateCamp(id: number, data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/camps/${id}`, {
    method: "POST",
    body: data,
  });
  return res.json();
}

export async function deleteCamp(id: number) {
  const res = await adminFetch(`/api/admin/camps/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Trainers
export async function getTrainers() {
  const res = await adminFetch("/api/admin/trainers", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function createTrainer(data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/trainers`, {
    method: "POST",
    body: data,
  });
  return res.json();
}

export async function updateTrainer(id: number, data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/trainers/${id}`, {
    method: "POST",
    body: data,
  });
  return res.json();
}

export async function deleteTrainer(id: number) {
  const res = await adminFetch(`/api/admin/trainers/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Contacts
export async function getContacts(status?: string) {
  const url = status
    ? `/api/admin/contacts?status=${status}`
    : `/api/admin/contacts`;
  const res = await adminFetch(url);
  return res.json();
}

export async function markContactRead(id: number) {
  const res = await adminFetch(`/api/admin/contacts/${id}/mark-read`, {
    method: "PUT",
  });
  return res.json();
}

export async function deleteContact(id: number) {
  const res = await adminFetch(`/api/admin/contacts/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Applications
export async function getApplications() {
  const res = await adminFetch("/api/admin/trainer-applications", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function updateApplicationStatus(id: number, status: string) {
  const res = await adminFetch(`/api/admin/trainer-applications/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
  return res.json();
}

export async function deleteApplication(id: number) {
  const res = await adminFetch(`/api/admin/trainer-applications/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Consultations
export async function getConsultations(status?: string) {
  const url = status
    ? `/api/admin/consultations?status=${status}`
    : `/api/admin/consultations`;
  const res = await adminFetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function updateConsultationStatus(
  id: number,
  status: string,
  notes?: string,
) {
  const res = await adminFetch(`/api/admin/consultations/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status, admin_notes: notes }),
  });
  return res.json();
}

export async function deleteConsultation(id: number) {
  const res = await adminFetch(`/api/admin/consultations/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Settings
export async function getSettings() {
  const res = await adminFetch(`/api/admin/settings`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function updateSettings(settings: any[]) {
  const res = await adminFetch(`/api/admin/settings`, {
    method: "PUT",
    body: JSON.stringify({ settings }),
  });
  return res.json();
}

// Statistics
export async function getStatistics() {
  const res = await adminFetch(`/api/v1/statistics`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function getStatisticsIcons() {
  const res = await adminFetch(`/api/admin/statistics/icons`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function addStatistic(data: {
  title: string;
  count: string;
  icon_name: string;
}) {
  const res = await adminFetch(`/api/admin/statistics`, {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateStatistic(
  id: number,
  data: { title: string; count: string; icon_name: string },
) {
  const res = await adminFetch(`/api/admin/statistics/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteStatistic(id: number) {
  const res = await adminFetch(`/api/admin/statistics/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Activity Carousel
export async function getActivityImages(activityId: number) {
  const res = await adminFetch(`/api/admin/activities/${activityId}/images`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function addActivityImage(activityId: number, data: FormData) {
  const res = await fetch(
    `${API_BASE}/api/admin/activities/${activityId}/images`,
    {
      method: "POST",
      body: data,
    },
  );
  return res.json();
}

export async function deleteActivityImage(imageId: number) {
  const res = await adminFetch(`/api/admin/activities/images/${imageId}`, {
    method: "DELETE",
  });
  return res.json();
}

// Reviews
export async function getReviews() {
  const res = await adminFetch("/api/admin/reviews", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function approveReview(id: number) {
  const res = await adminFetch(`/api/admin/reviews/${id}/approve`, {
    method: "PUT",
  });
  return res.json();
}

export async function rejectReview(id: number) {
  const res = await adminFetch(`/api/admin/reviews/${id}/approve`, {
    method: "PUT",
  });
  return res.json();
}

export async function deleteReview(id: number) {
  const res = await adminFetch(`/api/admin/reviews/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

async function handleResponse(res: Response) {
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    let msg = errorBody.message || "حدث خطأ غير متوقع";
    if (errorBody.errors) {
      const details = Object.values(errorBody.errors).flat().join(", ");
      msg += `: ${details}`;
    }
    throw new Error(msg);
  }
  return res.json();
}

// Khawatir Categories
export async function getAdminKhawatirCategories() {
  const res = await adminFetch("/api/admin/khawatir/categories", {
    cache: "no-store",
    headers: {
      Pragma: "no-cache",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
  return handleResponse(res);
}

export async function createKhawatirCategory(data: any) {
  const res = await adminFetch("/api/admin/khawatir/categories", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateKhawatirCategory(id: number, data: any) {
  const res = await adminFetch(`/api/admin/khawatir/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function deleteKhawatirCategory(id: number) {
  const res = await adminFetch(`/api/admin/khawatir/categories/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}

// Khawatir Posts
export async function getAdminKhawatirPosts(categoryId?: number) {
  const url = categoryId
    ? `/api/admin/khawatir/posts?category_id=${categoryId}`
    : "/api/admin/khawatir/posts";
  const res = await adminFetch(url, {
    cache: "no-store",
    headers: {
      Pragma: "no-cache",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
  return handleResponse(res);
}

export async function createKhawatirPost(data: any) {
  const res = await adminFetch("/api/admin/khawatir/posts", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateKhawatirPost(id: number, data: any) {
  const res = await adminFetch(`/api/admin/khawatir/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function deleteKhawatirPost(id: number) {
  const res = await adminFetch(`/api/admin/khawatir/posts/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}

// Khawatir Post Images
export async function addKhawatirPostImages(postId: number, data: FormData) {
  const res = await fetch(
    `${API_BASE}/api/admin/khawatir/posts/${postId}/images`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: data,
    },
  );
  return handleResponse(res);
}

export async function deleteKhawatirPostImage(imageId: number) {
  const res = await adminFetch(`/api/admin/khawatir/images/${imageId}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}

// 1. Fetch All Locations
export async function getAdminMapLocations() {
  const res = await fetch("/api/admin/map-locations");
  return res.json();
}

// 2. Create Location
export async function createMapLocation(data: FormData) {
  const res = await fetch("/api/admin/map-locations", {
    method: "POST",
    body: data,
  });
  return res.json();
}

// 3. Update Location
export async function updateMapLocation(id: number, payload: FormData) {
  const response = await fetch(`/api/admin/map-locations/${id}`, {
    method: "POST",
    body: payload,
  });

  const resData = await response.json();

  if (!response.ok) {
    throw new Error(resData.message || "Failed to update");
  }

  return resData.data;
}

// 4. Delete Whole Location
export async function deleteMapLocation(id: number) {
  const res = await fetch(`/api/admin/map-locations/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// 5. Delete Specific Image
export async function deleteMapLocationImage(imageId: number) {
  const res = await fetch(`/api/admin/map-locations/images/${imageId}`, {
    method: "DELETE",
  });
  return res.json();
}

// Activity Requests
export async function getActivityRequests() {
  const res = await adminFetch("/api/admin/activity-requests");
  return res.json();
}

export async function getActivityRequest(id: number) {
  const res = await adminFetch(`/api/admin/activity-requests/${id}`);
  return res.json();
}

export async function markActivityRequestRead(id: number) {
  const res = await adminFetch(`/api/admin/activity-requests/${id}/read`, {
    method: "PUT",
  });
  return res.json();
}

export async function deleteActivityRequest(id: number) {
  const res = await adminFetch(`/api/admin/activity-requests/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// News
export async function getAdminNews() {
  const res = await adminFetch("/api/admin/news");
  return res.json();
}

export async function createNews(data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/news`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: data,
  });
  return res.json();
}

export async function getNewsItem(id: number) {
  const res = await adminFetch(`/api/admin/news/${id}`);
  return res.json();
}

export async function updateNews(id: number, data: FormData) {
  data.append("_method", "PUT");
  const res = await fetch(`${API_BASE}/api/admin/news/${id}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: data,
  });
  return res.json();
}

export async function deleteNews(id: number) {
  const res = await adminFetch(`/api/admin/news/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Video Settings
export async function getAdminVideo() {
  const res = await adminFetch(`/api/admin/video`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function updateAdminVideo(videoUrl: string) {
  const res = await adminFetch(`/api/admin/video`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ video_url: videoUrl }),
  });
  return res.json();
}

export async function deleteAdminVideo() {
  const res = await adminFetch(`/api/admin/video`, {
    method: "DELETE",
  });
  return res.json();
}

// Partners Settings
export async function getAdminPartners() {
  const res = await adminFetch(`/api/admin/partners`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function createAdminPartner(data: FormData) {
  const res = await fetch(`${API_BASE}/api/admin/partners`, {
    method: "POST",
    body: data,
  });
  return res.json();
}

export async function deleteAdminPartner(id: number) {
  const res = await adminFetch(`/api/admin/partners/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// About Sections
export async function getAboutSections() {
  const res = await adminFetch(`/api/admin/goals`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
}

export async function createAboutSection(text: string) {
  const res = await adminFetch(`/api/admin/goals`, {
    method: "POST",
    body: JSON.stringify({ text: text }),
  });
  return res.json();
}

export async function updateAboutSection(id: number, text: string) {
  const res = await adminFetch(`/api/admin/goals/${id}`, {
    method: "PUT",
    body: JSON.stringify({ text: text }),
  });
  return res.json();
}

export async function deleteAboutSection(id: number) {
  const res = await adminFetch(`/api/admin/goals/${id}`, {
    method: "DELETE",
  });
  return res.json();
}
