// Copies every consultation enquiry into the studio's Google Sheet, at the
// same moment the form hands the details to WhatsApp. The sheet is written by
// a small Google Apps Script attached to it (scripts/google-sheet/leads.gs);
// LEAD_SHEET_URL is that script's web-app address, set in the Vercel project.
// Until it is set this route answers 503 and the form carries on to WhatsApp
// exactly as before.

const text = (value, max = 200) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function POST(request) {
  const sheetUrl = process.env.LEAD_SHEET_URL;
  if (!sheetUrl) {
    return Response.json({ ok: false, error: "The lead sheet is not connected." }, { status: 503 });
  }

  // Only the site's own form may add rows.
  const origin = request.headers.get("origin");
  if (origin && origin.replace(/^https?:\/\//, "") !== request.headers.get("host")) {
    return Response.json({ ok: false, error: "Not allowed." }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const lead = {
    vertical: text(body.vertical, 60),
    name: text(body.name, 120),
    phone: text(body.phone, 30),
    area: text(body.area, 120),
    location: text(body.location, 160),
    type: text(body.type, 40),
    photos: (Array.isArray(body.photos) ? body.photos : [])
      .filter((link) => typeof link === "string" && link.startsWith("https://"))
      .slice(0, 10),
    photoNote: text(body.photoNote, 80),
    page: text(body.page, 200),
  };
  if (!lead.name || !/^[+0-9 ()-]{10,16}$/.test(lead.phone)) {
    return Response.json({ ok: false, error: "Name and number are required." }, { status: 400 });
  }

  try {
    const response = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.ok) {
      throw new Error(result?.error ?? `The sheet answered ${response.status}`);
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Lead sheet:", error.message);
    return Response.json({ ok: false, error: "The sheet could not be updated." }, { status: 502 });
  }
}
