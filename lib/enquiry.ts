/** Send an admission enquiry to the admissions panel through our own server. Resolves true if it was saved there. */
export async function sendEnquiry(f: {
  parent: string;
  student: string;
  phone: string;
  cls?: string;
  email?: string;
  message?: string;
  website?: string;
}): Promise<{ ok: boolean; invalid?: string }> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...f, page: window.location.pathname }),
    });
    if (res.status === 400) return { ok: false, invalid: (await res.json().catch(() => null))?.message };
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}
