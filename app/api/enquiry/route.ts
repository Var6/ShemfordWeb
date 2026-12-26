import { NextRequest, NextResponse } from "next/server";

import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

/**
 * Admission enquiries from the website forms go to the school's admissions panel
 * (PANEL_URL) from here, on the server, with a secret key (PANEL_INTAKE_KEY) that
 * never reaches the browser. If the panel is not set up or does not answer, this
 * returns 502 and the form falls back to its email path, so no enquiry is lost.
 */
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "https://shemfordpatna.com,https://www.shemfordpatna.com")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const text = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

function originOk(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  // Vercel previews and local development.
  return process.env.NODE_ENV !== "production" || /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin);
}

export async function POST(request: NextRequest) {
  if (!originOk(request)) return NextResponse.json({ success: false, message: "Not allowed" }, { status: 403 });

  const ip = getClientIp(request);
  if (!checkRateLimit("enquiry:" + ip)) {
    return NextResponse.json({ success: false, message: "Too many tries. Please wait a minute." }, { status: 429 });
  }

  const raw = await request.text();
  if (raw.length > 8000) return NextResponse.json({ success: false, message: "Too large" }, { status: 413 });
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
  }

  // Hidden field only bots fill in: pretend it worked.
  if (text(data.website, 100)) return NextResponse.json({ success: true });

  const parent = text(data.parent, 120);
  const student = text(data.student, 120);
  const phone = text(data.phone, 30);
  if (!parent || !student || !/^(\+91|91|0)?[6-9]\d{9}$/.test(phone.replace(/[^\d+]/g, ""))) {
    return NextResponse.json({ success: false, message: "Please check the name, child's name and a 10-digit mobile number." }, { status: 400 });
  }

  const panel = process.env.PANEL_URL?.replace(/\/+$/, "");
  const key = process.env.PANEL_INTAKE_KEY;
  if (!panel || !key) return NextResponse.json({ success: false, message: "Not connected" }, { status: 502 });

  try {
    const res = await fetch(`${panel}/api/public/enquiry`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-intake-key": key, "x-visitor-ip": ip },
      body: JSON.stringify({
        parent,
        student,
        phone,
        cls: text(data.cls, 60) || undefined,
        email: text(data.email, 200) || undefined,
        message: text(data.message, 1500) || undefined,
        page: text(data.page, 200) || undefined,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 429) return NextResponse.json({ success: false, message: "Too many tries. Please wait." }, { status: 429 });
    if (!res.ok) throw new Error(`panel answered ${res.status}`);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Enquiry forward failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ success: false, message: "Could not reach admissions" }, { status: 502 });
  }
}
