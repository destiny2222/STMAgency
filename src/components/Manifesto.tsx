"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.14, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export function Manifesto({ story }: { story: string }) {
  const words = story.trim().split(/\s+/);
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  return (
    <section className="px-5 py-32 sm:px-10 lg:py-48">
      <p ref={ref} className="mx-auto max-w-5xl font-wide text-[clamp(1.75rem,4.2vw,3.75rem)] font-semibold leading-[1.2]">
        {words.map((word, i) => (
          <Word key={i} word={word} index={i} total={words.length} progress={scrollYProgress} />
        ))}
      </p>
    </section>
  );
}
