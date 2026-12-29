"use client";

import { useState } from "react";
import { CONTACT_EMAIL, SERVICES } from "@/data/site";

const FIELD =
  "mt-1 w-full border-b-2 border-brand/30 bg-transparent py-3 text-lg text-brand outline-none focus:border-brand";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setError(body?.error ?? "Your message couldn't be sent.");
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setError("Your message couldn't be sent. Check your connection and try again.");
      setStatus("idle");
    }
  }

  return (
    <section id="contact" className="rounded-t-[2.5rem] bg-cream px-5 py-24 text-brand sm:px-10 lg:py-36">
      <h2 className="display text-[clamp(2.75rem,11vw,11rem)]">Let&apos;s talk</h2>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.6fr]">
        <div className="text-lg font-medium">
          <p className="max-w-sm">Tell us what you are working on and where you want more enquiries.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-block break-all font-bold underline underline-offset-8">
            {CONTACT_EMAIL}
          </a>
        </div>

        {status === "sent" ? (
          <div role="status">
            <p className="display text-[clamp(1.75rem,4vw,3.5rem)]">Message sent</p>
            <p className="mt-5 text-lg font-medium">Thank you. We&apos;ll reply to the email address you gave us.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative grid gap-8 sm:grid-cols-2">
            {/* Spam trap: hidden from people, filled in by bots */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
            <label className="text-sm font-bold">
              Name
              <input name="name" required maxLength={100} autoComplete="name" className={FIELD} />
            </label>
            <label className="text-sm font-bold">
              Email
              <input name="email" type="email" required autoComplete="email" className={FIELD} />
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              What do you need help with?
              <select name="service" className={FIELD}>
                {SERVICES.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
                <option>Not sure yet</option>
              </select>
            </label>
            <label className="text-sm font-bold sm:col-span-2">
              Message
              <textarea name="message" rows={3} required maxLength={5000} className={FIELD} />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-brand px-10 py-4 font-bold text-white transition-colors hover:bg-night disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
              <p role="alert" className="mt-5 font-semibold text-[#a3230f]">
                {error && (
                  <>
                    {error} You can also email{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">{CONTACT_EMAIL}</a>.
                  </>
                )}
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
