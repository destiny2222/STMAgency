import { CONTACT_EMAIL, SERVICES } from "@/data/site";

const HELP_OPTIONS = [...SERVICES.map((s) => s.title), "Not sure yet"];

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = Object(await request.json());
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden field that people never see. Bots fill it in, so quietly drop those.
  if (clean(data.website, 200)) return Response.json({ ok: true });

  const name = clean(data.name, 100).replace(/\s+/g, " ");
  const email = clean(data.email, 200);
  const message = clean(data.message, 5000);
  const service = HELP_OPTIONS.includes(data.service as string) ? data.service : "Not sure yet";

  if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return Response.json({ error: "Please fill in your name, a valid email address and a message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, so the message was not sent.");
    return Response.json({ error: "The form isn't available right now." }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "PPP website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || CONTACT_EMAIL],
        reply_to: email,
        subject: `Website enquiry from ${name}: ${service}`,
        text: `Name: ${name}\nEmail: ${email}\nNeeds help with: ${service}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend replied ${res.status}: ${await res.text()}`);
  } catch (error) {
    console.error("Contact form:", error);
    return Response.json({ error: "Your message couldn't be sent." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
