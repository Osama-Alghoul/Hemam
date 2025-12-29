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

export async function getSettings() {
  const response = await fetch(`${API_BASE}/api/v1/settings`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
  return response.json();
}
