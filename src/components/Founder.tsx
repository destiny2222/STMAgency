import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { FOUNDER } from "@/data/site";

// Save the portrait as public/brand/rukky.jpg (or .jpeg, .png, .webp) and it appears here.
const photo = () =>
  ["jpg", "jpeg", "png", "webp"]
    .map((ext) => `/brand/rukky.${ext}`)
    .find((path) => existsSync(join(process.cwd(), "public", path)));

export function Founder() {
  const src = photo();

  const heading = (
    <div>
      <h2 className={`display ${src ? "text-[clamp(2.75rem,6.5vw,6.5rem)]" : "text-[clamp(2.75rem,8.5vw,8rem)]"}`}>
        Meet <span className="block text-cream">{FOUNDER.name}</span>
      </h2>
      <p className="mt-8 text-lg font-bold">{FOUNDER.fullName}, Founder</p>
    </div>
  );

  return (
    <section id="founder" className="bg-brand px-5 py-28 sm:px-10 lg:py-40">
      <div className={`grid gap-12 lg:gap-20 ${src ? "lg:grid-cols-[1fr_1.15fr] lg:items-center" : "lg:grid-cols-[1.2fr_1fr]"}`}>
        {src ? (
          <div className="relative aspect-[4/5] w-full max-w-xl overflow-hidden rounded-3xl bg-night-soft">
            <Image
              src={src}
              alt={`${FOUNDER.name}, founder of PPP Creative Media`}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        ) : (
          heading
        )}

        <div>
          {src && <div className="mb-10">{heading}</div>}
          {FOUNDER.bio.map((paragraph) => (
            <p key={paragraph} className="mb-6 text-lg font-medium leading-relaxed lg:text-xl">
              {paragraph}
            </p>
          ))}
          <ul className="mt-10 border-b border-white/25">
            {FOUNDER.credentials.map((item) => (
              <li key={item} className="border-t border-white/25 py-4 font-bold text-cream">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
