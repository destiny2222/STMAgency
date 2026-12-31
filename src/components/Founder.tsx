import Image from "next/image";
import { getFounder, picture } from "@/lib/content";

export async function Founder() {
  const founder = await getFounder();
  const photo = picture(founder.photo);

  const heading = (
    <div>
      <h1 className={`display ${photo ? "text-[clamp(2.75rem,6.5vw,6.5rem)]" : "text-[clamp(2.75rem,8.5vw,8rem)]"}`}>
        Meet <span className="block text-cream">{founder.name}</span>
      </h1>
      <p className="mt-8 text-lg font-bold">{founder.fullName}, Founder</p>
    </div>
  );

  return (
    <section id="founder" className="bg-brand px-5 pb-28 pt-36 sm:px-10 lg:pb-40 lg:pt-48">
      <div className={`grid gap-12 lg:gap-20 ${photo ? "lg:grid-cols-[1fr_1.15fr] lg:items-center" : "lg:grid-cols-[1.2fr_1fr]"}`}>
        {photo ? (
          <div className="relative aspect-[4/5] w-full max-w-xl overflow-hidden rounded-3xl bg-night-soft">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        ) : (
          heading
        )}

        <div>
          {photo && <div className="mb-10">{heading}</div>}
          {founder.bio.split(/\n\s*\n/).map((paragraph) => (
            <p key={paragraph} className="mb-6 text-lg font-medium leading-relaxed lg:text-xl">
              {paragraph}
            </p>
          ))}
          <ul className="mt-10 border-b border-white/25">
            {founder.credentials?.map((item) => (
              <li key={item.id} className="border-t border-white/25 py-4 font-bold text-cream">
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
