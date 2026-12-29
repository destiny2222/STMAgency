"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STEPS = [
  { title: "Listen", text: "We start with who your buyers are and what they care about." },
  { title: "Sharpen", text: "We define what sets you apart and give it a clear look and voice." },
  { title: "Launch", text: "We put your campaigns to work to bring in enquiries." },
];

const HEXAGON = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

function Step({ step, last }: { step: (typeof STEPS)[number]; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  // The line follows a point 65% of the way down the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.65"] });
  const lit = useTransform(scrollYProgress, [0, 0.12], [0, 1]);
  const textOpacity = useTransform(lit, [0, 1], [0.35, 1]);

  return (
    <li ref={ref} className={`relative pl-16 sm:pl-24 ${last ? "" : "pb-24 lg:pb-40"}`}>
      {!last && (
        <span aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-0.5 bg-white/15 sm:left-7">
          <motion.span style={{ scaleY: scrollYProgress }} className="block h-full origin-top bg-cream" />
        </span>
      )}
      <span aria-hidden="true" className={`absolute left-0 top-0 h-[2.9rem] w-[2.6rem] bg-[#29403a] sm:h-16 sm:w-[3.6rem] ${HEXAGON}`}>
        <motion.span style={{ opacity: lit }} className="block h-full bg-cream" />
      </span>

      <motion.div style={{ opacity: textOpacity }}>
        <h3 className="display text-[clamp(2.1rem,5.5vw,5rem)]">{step.title}</h3>
        <p className="mt-5 max-w-md text-lg font-medium text-white/85 lg:text-xl">{step.text}</p>
      </motion.div>
    </li>
  );
}

export function Process() {
  return (
    <section id="process" className="grid gap-16 px-5 py-28 sm:px-10 lg:grid-cols-[1fr_1.3fr] lg:py-44">
      <h2 className="display h-fit text-[clamp(2.5rem,6.5vw,6.5rem)] lg:sticky lg:top-32">
        How we <span className="block text-cream">work</span>
      </h2>
      <ol>
        {STEPS.map((step, i) => (
          <Step key={step.title} step={step} last={i === STEPS.length - 1} />
        ))}
      </ol>
    </section>
  );
}
