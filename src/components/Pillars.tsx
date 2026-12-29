"use client";

import { useState } from "react";
import Image from "next/image";
import { PILLARS, PILLARS_INTRO } from "@/data/site";

const STYLES = [
  { panel: "bg-cream text-brand", image: "/brand/brand-cap.jpg" },
  { panel: "bg-leaf text-white", image: "/brand/brand-bag.jpg" },
  { panel: "bg-white text-brand", image: "/brand/media-outlet.jpg" },
];

export function Pillars() {
  const [active, setActive] = useState(0);

  return (
    <section id="pillars" className="pb-28 lg:pb-40">
      <h2 className="display px-5 text-[clamp(2.5rem,8vw,7.5rem)] sm:px-10">
        Our <span className="whitespace-nowrap text-cream">three Ps</span>
      </h2>
      <p className="mt-6 max-w-2xl px-5 text-lg font-medium text-white/80 sm:px-10 lg:text-xl">{PILLARS_INTRO}</p>

      <div className="mt-12 flex flex-col gap-3 px-3 sm:px-6 lg:h-[42rem] lg:flex-row">
        {PILLARS.map((pillar, i) => {
          const open = i === active;
          return (
            <article
              key={pillar.title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              tabIndex={0}
              className={`relative flex min-w-0 cursor-pointer flex-col justify-between gap-8 overflow-hidden rounded-3xl p-7 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:basis-0 lg:p-7 xl:p-9 ${STYLES[i].panel} ${
                open ? "lg:grow-[2.4]" : "lg:grow"
              }`}
            >
              <div
                className={`relative aspect-square w-full max-w-72 self-end [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] transition-transform duration-700 ${
                  open ? "scale-100" : "lg:scale-75"
                }`}
              >
                <Image src={STYLES[i].image} alt="" fill sizes="288px" className="object-cover" />
              </div>

              <div>
                <h3 className="display text-2xl lg:text-[clamp(1.15rem,1.85vw,2.2rem)]">{pillar.title}</h3>
                <div
                  className={`grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "" : "lg:grid-rows-[0fr] lg:opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden lg:w-[26rem]">
                    <p className="mt-4 text-lg font-medium leading-relaxed">{pillar.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {pillar.points.map((point) => (
                        <li key={point} className="rounded-full border border-current px-3 py-1 text-sm font-semibold">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
