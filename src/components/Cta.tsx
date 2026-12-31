import Link from "next/link";
import { getSettings } from "@/lib/content";

export async function Cta() {
  const { ctaTitle, contactText } = await getSettings();

  return (
    <section className="rounded-t-[2.5rem] bg-cream px-5 py-20 text-brand sm:px-10 lg:py-28">
      <h2 className="display text-[clamp(2.25rem,7vw,6.5rem)]">{ctaTitle}</h2>
      <p className="mt-6 max-w-md text-lg font-medium">
        {contactText}
      </p>
      <Link
        href="/contact"
        className="mt-8 inline-block rounded-full bg-brand px-10 py-4 font-bold text-white transition-colors hover:bg-night"
      >
        Let&apos;s talk
      </Link>
    </section>
  );
}
