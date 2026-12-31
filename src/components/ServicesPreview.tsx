import Link from "next/link";
import { getServices } from "@/lib/content";

// The short list on the home page. Each row opens the full details on /services.
export async function ServicesPreview() {
  const { services } = await getServices();

  return (
    <section className="pb-28 lg:pb-40">
      <h2 className="display px-5 text-[clamp(2.5rem,8vw,7.5rem)] sm:px-10">
        What <span className="whitespace-nowrap text-leaf">we do</span>
      </h2>
      <ul className="mt-14 border-b border-white/20">
        {services.map((service) => (
          <li key={service.anchor} className="border-t border-white/20">
            <Link
              href={`/services#${service.anchor}`}
              className="display block px-5 py-8 text-[clamp(1.5rem,3.3vw,3.1rem)] transition-colors duration-300 hover:bg-cream hover:text-brand focus-visible:-outline-offset-4 sm:px-10"
            >
              {service.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
