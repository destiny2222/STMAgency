import { SERVICES } from "@/data/site";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 pb-28 lg:pb-40">
      <div className="flex flex-col justify-between gap-6 px-5 sm:px-10 lg:flex-row lg:items-end">
        <h2 className="display shrink-0 text-[clamp(2.5rem,8vw,7.5rem)]">
          What <span className="whitespace-nowrap text-leaf">we do</span>
        </h2>
        <p className="max-w-sm text-lg font-medium text-white/80">
          We mix good design with smart tech to help your business grow, with creative and tech under one roof.
        </p>
      </div>

      <ul className="mt-14 border-b border-white/20">
        {SERVICES.map((service) => (
          <li
            key={service.title}
            className="group grid gap-4 border-t border-white/20 px-5 py-9 transition-colors duration-300 hover:bg-cream hover:text-brand sm:px-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16 lg:py-12"
          >
            <h3 className="display text-[clamp(1.5rem,3.3vw,3.1rem)] transition-transform duration-500 lg:group-hover:translate-x-4">
              {service.title}
            </h3>
            <div>
              <p className="max-w-lg text-lg font-medium">{service.text}</p>
              {service.tags && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-current px-3 py-1 text-sm font-semibold">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
