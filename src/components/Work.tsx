import Image from "next/image";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-3 pb-28 sm:px-6 lg:pb-40">
      <h2 className="display px-2 text-[clamp(2.5rem,8vw,7.5rem)] sm:px-4">
        Our <span className="text-cream">work</span>
      </h2>

      <article className="mt-12 grid gap-12 rounded-3xl bg-cream p-7 text-brand sm:p-12 lg:grid-cols-2 lg:items-end lg:p-16">
        <p className="display leading-[0.8]">
          <span className="block text-[clamp(7rem,21vw,19rem)]">90</span>
          <span className="mt-4 block text-[clamp(1.75rem,4.6vw,4.2rem)]">day plan</span>
        </p>
        <div className="max-w-lg lg:justify-self-end">
          <p className="font-bold">UK home care company</p>
          <h3 className="display mt-3 text-[clamp(1.6rem,2.8vw,2.6rem)]">Marketing plan</h3>
          <p className="mt-5 text-lg font-medium">
            A clear 90-day marketing plan to help a UK home care business reach more families and get noticed locally.
          </p>
        </div>
      </article>

      <article className="group mt-4 grid overflow-hidden rounded-3xl bg-night-soft md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/brand/brand-bag.jpg"
            alt="Green tote bag printed with the PPP emblem"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="p-7 sm:p-12 md:self-end lg:p-16">
          <p className="font-bold text-cream">PPP Creative Media</p>
          <h3 className="display mt-3 text-[clamp(1.6rem,2.8vw,2.6rem)]">Brand look</h3>
          <p className="mt-5 max-w-md text-lg font-medium text-white/85">
            Our own logo, colours and full brand style, designed from scratch.
          </p>
        </div>
      </article>
    </section>
  );
}
