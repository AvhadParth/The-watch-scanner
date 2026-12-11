import { NextResponse } from "next/server";

/**
 * Valuation enquiries.
 *
 * The live store collects these through a third-party form, which this build
 * has no credentials for. Set VALUATION_WEBHOOK_URL (a CRM, Zapier/Make hook,
 * or the client's own endpoint) and every enquiry, photos included, is
 * forwarded there as multipart/form-data. Until it is set, the route says so
 * plainly and the form sends people to WhatsApp instead. Nothing is stored here.
 */
const MAX_PHOTOS = 6;
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const REQUIRED = ["brand", "model", "condition", "intent", "name", "phone"] as const;

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "The form could not be read. Please try again." }, { status: 400 });
  }

  // Honeypot: real people never fill this field.
  if (String(form.get("company") ?? "")) return NextResponse.json({ ok: true });

  const missing = REQUIRED.filter((k) => !String(form.get(k) ?? "").trim());
  if (missing.length) {
    return NextResponse.json({ ok: false, error: `Please fill in: ${missing.join(", ")}.`, missing }, { status: 422 });
  }

  const photos = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (photos.length > MAX_PHOTOS) return NextResponse.json({ ok: false, error: `Attach up to ${MAX_PHOTOS} photos.` }, { status: 422 });
  if (photos.some((f) => f.size > MAX_PHOTO_BYTES || !f.type.startsWith("image/"))) {
    return NextResponse.json({ ok: false, error: "Photos must be images of 8 MB or less." }, { status: 422 });
  }

  const hook = process.env.VALUATION_WEBHOOK_URL;
  if (!hook) {
    return NextResponse.json(
      // 200, not an error status: this is a known setup state, not a failure.
      { ok: false, connected: false, error: "Online sending is not switched on yet. Please continue on WhatsApp and we will reply there." },
      { status: 200 }
    );
  }

  const out = new FormData();
  for (const [k, v] of form.entries()) if (k !== "photos" && k !== "company") out.append(k, v);
  photos.forEach((f) => out.append("photos", f, f.name));
  out.append("source", "thewatchscanner.com redesign: valuation form");
  out.append("submittedAt", new Date().toISOString());

  try {
    const res = await fetch(hook, { method: "POST", body: out, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return NextResponse.json({ ok: false, error: "Your details did not send. Please try again, or continue on WhatsApp." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
