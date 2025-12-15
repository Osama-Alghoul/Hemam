// Admin API helper functions

const API_BASE = process.env.NEXT_PUBLIC_API;

function getAuthHeaders() {
  const token = localStorage.getItem("admin_token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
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
    localStorage.removeItem("admin_token");
    window.location.href = "/admin/login";
    throw new Error("Unauthorized");
  }

  return response;
}

// Dashboard
export async function getDashboard() {
  const res = await adminFetch("/api/admin/dashboard", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

// Annual Programs
export async function getAnnualPrograms() {
  const res = await adminFetch("/api/admin/annual-programs", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

export async function createAnnualProgram(data: any) {
  const token = localStorage.getItem("admin_token");
  const isFormData = data instanceof FormData;

  const headers: HeadersInit = {
    Authorization: `Bearer ${token}`,
  };

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_BASE}/api/admin/annual-programs`, {
    method: "POST",
    headers,
    body: isFormData ? data : JSON.stringify(data),
  });
  return res.json();
}

export async function updateAnnualProgram(id: number, data: any) {
  const token = localStorage.getItem("admin_token");
  const isFormData = data instanceof FormData;

  const headers: HeadersInit = {
    Authorization: `Bearer ${token}`,
  };

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_BASE}/api/admin/annual-programs/${id}`, {
    method: "POST",
    headers,
    body: isFormData ? data : JSON.stringify(data),
  });
  return res.json();
}

export async function deleteAnnualProgram(id: number) {
  const res = await adminFetch(`/api/admin/annual-programs/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// Projects
export async function getProjects() {
  const res = await adminFetch("/api/admin/projects", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

export async function createProject(data: FormData) {
  const token = localStorage.getItem("admin_token");
  const res = await fetch(`${API_BASE}/api/admin/projects`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
  });
  return res.json();
}

export async function updateProject(id: number, data: FormData) {
  const token = localStorage.getItem("admin_token");
  const res = await fetch(`${API_BASE}/api/admin/projects/${id}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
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
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

export async function createCamp(data: any) {
  const res = await adminFetch("/api/admin/camps", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateCamp(id: number, data: any) {
  const res = await adminFetch(`/api/admin/camps/${id}`, {
    method: "POST",
    body: JSON.stringify(data),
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
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

export async function createTrainer(data: FormData) {
  const token = localStorage.getItem("admin_token");
  const res = await fetch(`${API_BASE}/api/admin/trainers`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
  });
  return res.json();
}

export async function updateTrainer(id: number, data: FormData) {
  const token = localStorage.getItem("admin_token");
  const res = await fetch(`${API_BASE}/api/admin/trainers/${id}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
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
    : "/api/admin/contacts";
  const res = await adminFetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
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
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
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
    : "/api/admin/consultations";
  const res = await adminFetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

export async function updateConsultationStatus(
  id: number,
  status: string,
  notes?: string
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
  const res = await adminFetch("/api/admin/settings", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

export async function updateSettings(settings: any[]) {
  const res = await adminFetch("/api/admin/settings", {
    method: "PUT",
    body: JSON.stringify({ settings }),
  });
  return res.json();
}

// Statistics
export async function getStatistics() {
  const res = await adminFetch("/api/admin/statistics", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
    },
  });
  return res.json();
}

export async function updateStatistics(data: any) {
  const res = await adminFetch("/api/admin/statistics", {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return res.json();
}
