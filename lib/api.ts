import { Settings } from "@/types/settings";


const API_BASE = process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

export async function submitTrainerApplication(data: any) {
  try {
    const response = await fetch(`${API_BASE}/api/v1/trainer-applications`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });
    return response;
  } catch (error) {
    console.error("Error submitting trainer application:", error);
    return null;
  }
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
  try {
    const response = await fetch(`${API_BASE}/api/v1/search?q=${query}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return { data: [] };
    return response.json();
  } catch (error) {
    console.error("Error searching global:", error);
    return { data: [] };
  }
}

export async function getReviews() {
  try {
    const response = await fetch(`${API_BASE}/api/v1/reviews`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return { data: [] };
    return response.json();
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return { data: [] };
  }
}

export async function getActivityReviews(activityId: string | number) {
  try {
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
    if (!response.ok) return { data: [] };
    return response.json();
  } catch (error) {
    console.error("Error fetching activity reviews:", error);
    return { data: [] };
  }
}

export async function submitReview(data: {
  person_name: string;
  activity_id: number | string;
  rating: number;
  comment?: string;
}) {
  try {
    const response = await fetch(`${API_BASE}/api/v1/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });
    return response;
  } catch (error) {
    console.error("Error submitting review:", error);
    return null;
  }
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
  try {
    const response = await fetch(`${API_BASE}/api/v1/khawatir/categories`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      return { data: [] };
    }
    return response.json();
  } catch (error) {
    console.error("Error fetchingawatir categories:", error);
    return { data: [] };
  }
}

export async function getKhawatirPosts(categoryId: number | string) {
  try {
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
    if (!response.ok) return { data: [] };
    return response.json();
  } catch (error) {
    console.error("Error fetching khawater posts:", error);
    return { data: [] };
  }
}

export async function getKhaterPost(id: number | string) {
  try {
    const response = await fetch(`${API_BASE}/api/v1/khawatir/posts/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return { data: null };
    return response.json();
  } catch (error) {
    console.error("Error fetching khater post:", error);
    return { data: null };
  }
}

export async function getProgram(id: string | number) {
  try {
    const response = await fetch(`${API_BASE}/api/v1/activities/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return { data: null };
    return response.json();
  } catch (error) {
    console.error("Error fetching program:", error);
    return { data: null };
  }
}

// Map Locations
export async function getMapLocations() {
  try {
    const response = await fetch(`${API_BASE}/api/v1/map-locations`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return { data: [] };
    return response.json();
  } catch (error) {
    console.error("Error fetching map locations:", error);
    return { data: [] };
  }
}

export async function submitActivityRequest(data: any) {
  try {
    const response = await fetch(`${API_BASE}/api/v1/activities/requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });
    return response.json();
  } catch (error) {
    console.error("Error submitting activity request:", error);
    return { success: false };
  }
}

// News
export async function getNews() {
  try {
    const response = await fetch(`${API_BASE}/api/v1/news`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return { data: [] };
    return response.json();
  } catch (error) {
    console.error("Error fetching news:", error);
    return { data: [] };
  }
}

export async function getNewsItem(id: number | string) {
  try {
    const response = await fetch(`${API_BASE}/api/v1/news/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    if (!response.ok) return { data: null };
    return response.json();
  } catch (error) {
    console.error("Error fetching news item:", error);
    return { data: null };
  }
}

export async function getVideo() {
  try {
    const response = await fetch(`${API_BASE}/api/v1/video`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching video settings:", error);
    return null;
  }
}

export async function getPartners() {
  try {
    const response = await fetch(`${API_BASE}/api/v1/partners`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching partners:", error);
    return null;
  }
}

