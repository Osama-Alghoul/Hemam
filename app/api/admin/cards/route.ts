import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

/**
 * In-place card editing for the database-backed cards (the about page's
 * goals, statistics, partners, trainers). Multipart body:
 *   resource, op (create | update | delete | reorder), id, ids (JSON),
 *   the card's fields, and an optional `image` file.
 * Only the fields listed here are forwarded, under the backend's names.
 */
const RESOURCES = {
  aboutGoals: {
    path: "goals",
    fields: { text: "text" },
    image: false,
    json: true,
  },
  statistics: {
    path: "statistics",
    fields: { title: "title", count: "count", icon_name: "icon_name" },
    image: false,
    json: true,
  },
  partners: {
    path: "partners",
    fields: { name: "name" },
    image: true,
    json: false,
  },
  trainers: {
    path: "trainers",
    fields: {
      name: "name_ar",
      bio: "bio_ar",
      name_en: "name_en",
      bio_en: "bio_en",
      is_active: "is_active",
      order: "order",
    },
    image: true,
    json: false,
  },
} as const;

type Resource = keyof typeof RESOURCES;

function error(message: string, status = 400) {
  return NextResponse.json({ message }, { status });
}

export async function POST(request: Request) {
  const token = (await cookies()).get("admin_token");
  if (!token) return error("انتهت الجلسة، سجّل الدخول من جديد.", 401);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return error("طلب غير صحيح.");
  }

  const resource = String(form.get("resource") ?? "") as Resource;
  const op = String(form.get("op") ?? "");
  const id = String(form.get("id") ?? "");
  const config = RESOURCES[resource];
  if (!config) return error("نوع البطاقات غير معروف.");
  if (["update", "delete"].includes(op) && !/^\d+$/.test(id)) {
    return error("معرّف البطاقة غير صحيح.");
  }

  const base = `${BASE_URL}/api/admin`;
  const path = config.path;
  const headers: Record<string, string> = {
    Accept: "application/json",
    Cookie: `admin_token=${token.value}`,
  };

  let url: string;
  let method = "POST";
  let body: BodyInit | undefined;

  if (op === "reorder") {
    let ids: unknown;
    try {
      ids = JSON.parse(String(form.get("ids") ?? "[]"));
    } catch {
      return error("ترتيب غير صحيح.");
    }
    url = `${base}/reorder/${path}`;
    headers["Content-Type"] = "application/json";
    body = JSON.stringify({ ids });
  } else if (op === "delete") {
    url = `${base}/${path}/${id}`;
    method = "DELETE";
  } else if (op === "create" || op === "update") {
    // Copy the whitelisted fields under the backend's names.
    const values: [string, string][] = [];
    for (const [field, backendName] of Object.entries(config.fields)) {
      const value = form.get(field);
      if (typeof value === "string") values.push([backendName, value]);
    }
    const image = form.get("image");

    if (config.json) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(Object.fromEntries(values));
      url = op === "create" ? `${base}/${path}` : `${base}/${path}/${id}`;
      method = op === "create" ? "POST" : "PUT";
    } else {
      const out = new FormData();
      for (const [name, value] of values) out.append(name, value);
      if (config.image && image instanceof File && image.size > 0) {
        out.append("image", image);
      }
      // PHP doesn't parse multipart PUT bodies: trainers' update is a
      // POST with Laravel's method override; partners' update is a POST.
      if (op === "update" && resource === "trainers") out.append("_method", "PUT");
      body = out;
      url = op === "create" ? `${base}/${path}` : `${base}/${path}/${id}`;
    }
  } else {
    return error("عملية غير معروفة.");
  }

  try {
    const response = await fetch(url, { method, headers, body, cache: "no-store" });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return NextResponse.json(
        {
          message:
            response.status === 401
              ? "انتهت الجلسة، سجّل الدخول من جديد."
              : data?.message || "تعذّر حفظ التعديل.",
          errors: data?.errors,
        },
        { status: response.status },
      );
    }
    return NextResponse.json({ success: true, data: data?.data ?? data });
  } catch (e) {
    console.error(`Error in card ${op} (${resource}):`, e);
    return error("تعذّر الاتصال بالخادم، حاول مرة أخرى.", 500);
  }
}
