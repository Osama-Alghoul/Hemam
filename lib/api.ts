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
