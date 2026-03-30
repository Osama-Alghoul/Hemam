import { Settings } from "@/types/settings";

const API_BASE = process.env.NEXT_PUBLIC_API;

export async function submitTrainerApplication(data: any) {
  const response = await fetch(`${API_BASE}/api/v1/trainer-applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  return response;
}

export async function submitDonation(data: any) {
  const response = await fetch(`${API_BASE}/api/v1/donations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  return response;
}

export async function searchGlobal(query: string) {
  const response = await fetch(`${API_BASE}/api/v1/search?q=${query}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}

export async function getReviews() {
  const response = await fetch(`${API_BASE}/api/v1/reviews`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}

export async function getActivityReviews(activityId: string | number) {
  const response = await fetch(
    `${API_BASE}/api/v1/activities/${activityId}/reviews`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    },
  );
  return response.json();
}

export async function submitReview(data: {
  person_name: string;
  activity_id: number | string;
  rating: number;
  comment?: string;
}) {
  const response = await fetch(`${API_BASE}/api/v1/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
  return response;
}

export async function getSettings(): Promise<Settings> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/settings`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch settings: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching settings:", error);
    // Return fallback settings to prevent build/runtime crashes
    return {
      site_name: "مركز همم",
      about_us: "منظمة همم لتطوير الشباب والبرامج التعليمية والمخيمات",
      contact_email: "info@hemam.ps",
      contact_phone: "+970",
      facebook_url: "#",
      instagram_url: "#",
    };
  }
}

// Khawatir
export async function getKhawatirCategories() {
  const response = await fetch(`${API_BASE}/api/v1/khawatir/categories`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}

export async function getKhawatirPosts(categoryId: number | string) {
  const response = await fetch(
    `${API_BASE}/api/v1/khawatir/categories/${categoryId}/posts`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    },
  );
  return response.json();
}

export async function getKhaterPost(id: number | string) {
  const response = await fetch(`${API_BASE}/api/v1/khawatir/posts/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}

export async function getProgram(id: string | number) {
  const response = await fetch(`${API_BASE}/api/v1/activities/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}

// Map Locations
export async function getMapLocations() {
  const response = await fetch(`${API_BASE}/api/v1/map-locations`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}

export async function submitActivityRequest(data: any) {
  const response = await fetch(`${API_BASE}/api/v1/activities/requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

// News
export async function getNews() {
  const response = await fetch(`${API_BASE}/api/v1/news`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}

export async function getNewsItem(id: number | string) {
  const response = await fetch(`${API_BASE}/api/v1/news/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}
