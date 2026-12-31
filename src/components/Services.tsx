import { getServices } from "@/lib/content";

export async function Services() {
  const { intro, services } = await getServices();

  return (
    <section id="services" className="pb-28 pt-32 lg:pb-40 lg:pt-44">
      <div className="flex flex-col justify-between gap-6 px-5 sm:px-10 lg:flex-row lg:items-end">
        <h1 className="display shrink-0 text-[clamp(2.5rem,8vw,7.5rem)]">
          What <span className="whitespace-nowrap text-leaf">we do</span>
        </h1>
        <p className="max-w-sm text-lg font-medium text-white/80">
          {intro}
        </p>
      </div>

      <ul className="mt-14 border-b border-white/20">
        {services.map((service) => (
          <li
            key={service.anchor}
            id={service.anchor}
            className="group grid scroll-mt-20 gap-4 border-t border-white/20 px-5 py-9 transition-colors duration-300 hover:bg-cream hover:text-brand sm:px-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16 lg:py-12"
          >
            <h2 className="display text-[clamp(1.5rem,3.3vw,3.1rem)] transition-transform duration-500 lg:group-hover:translate-x-4">
              {service.title}
            </h2>
            <div>
              <p className="max-w-lg text-lg font-medium">{service.text}</p>
              {service.tags.length > 0 && (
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
