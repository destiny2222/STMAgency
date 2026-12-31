import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-start justify-center px-5 pt-20 sm:px-10">
      <h1 className="display text-[clamp(2.25rem,7vw,6.5rem)]">Page not found</h1>
      <p className="mt-6 text-lg font-medium text-white/80">This page may have moved or been removed.</p>
      <Link href="/" className="mt-8 rounded-full bg-cream px-10 py-4 font-bold text-brand transition-colors hover:bg-white">
        Go to the home page
      </Link>
    </section>
  );
}
