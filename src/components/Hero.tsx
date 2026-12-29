"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const LINES = [
  { text: "We build", className: "text-white" },
  { text: "brands", className: "text-cream" },
  { text: "people choose", className: "text-white" },
];

export function Hero() {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start 0.1"] });
  // The hexagon from the logo opens out into a full picture as you scroll.
  const clipPath = useTransform(
    scrollYProgress,
    [0.15, 1],
    [
      "polygon(50% 0%, 82% 22%, 82% 78%, 50% 100%, 18% 78%, 18% 22%)",
      "polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%, 0% 100%, 0% 0%)",
    ],
  );

  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-5 pt-20 text-center">
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: 160 }}
          animate={{ opacity: 0.09, x: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute -right-[12%] top-[8%] w-[min(70vw,58rem)]"
        >
          <Image src="/brand/emblem-light.png" alt="" width={231} height={249} unoptimized className="w-full" />
        </motion.div>

        <h1 className="display relative text-[clamp(2.6rem,8.2vw,8rem)]">
          {LINES.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.06em]">
              <span className={`rise block ${line.className}`} style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <p className="relative mt-8 max-w-xl text-lg text-white/75 sm:text-xl">
          A full-service marketing agency based in Manchester, working with businesses in the UK and around the world.
        </p>
      </div>

      <div ref={frame} className="px-3 sm:px-6">
        <motion.div style={{ clipPath }} className="relative h-[44svh] overflow-hidden sm:h-[88svh]">
          <Image
            src="/brand/office.jpg"
            alt="Reception desk in front of a green wall with the PPP Creative Media logo"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_45%]"
          />
        </motion.div>
      </div>
    </section>
  );
}
