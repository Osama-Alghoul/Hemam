import { Settings } from "@/types/settings";
import toast from "react-hot-toast";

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
    toast.error("حدث خطأ  ما اثناء تقديم الطلب");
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
    toast.error("حدث خطأ  ما اثناء البحث العام");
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
    toast.error("حدث خطأ  ما اثناء جلب التقييمات");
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
    toast.error("حدث خطأ  ما اثناء جلب التقييمات");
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
    toast.error("حدث خطأ  ما اثناء تقديم التقييم");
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
    toast.error("حدث خطأ  ما اثناء جلب البيانات");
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
    toast.error("حدث خطأ  ما اثناء جلب التصنيفات");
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
    toast.error("حدث خطأ  ما اثناء جلب المنشورات");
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
    toast.error("حدث خطأ  ما اثناء جلب المنشور");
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
    toast.error("حدث خطأ  ما اثناء جلب البرنامج");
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
    toast.error("حدث خطأ  ما اثناء جلب المواقع");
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
    toast.error("حدث خطأ  ما اثناء تقديم طلب النشاط");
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
    toast.error("حدث خطأ  ما اثناء جلب الاخبار");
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
    toast.error("حدث خطأ  ما اثناء جلب الخبر");
    return { data: null };
  }
}
