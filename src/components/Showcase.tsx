"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const COLOURS = {
  cream: "bg-cream text-brand",
  white: "bg-white text-brand",
  green: "bg-brand text-white",
  dark: "bg-night text-cream",
};

type Item = { title: string; text: string; colour: keyof typeof COLOURS; image: { src: string; alt: string } };

function StackCard({ item, index, last, progress }: { item: Item; index: number; last: number; progress: MotionValue<number> }) {
  const reduced = useReducedMotion();
  // Once a card is pinned, it shrinks a little more for every card that lands on top of it.
  const scale = useTransform(progress, [Math.min(index / last, 0.999), 1], [1, reduced ? 1 : 1 - (last - index) * 0.045]);

  return (
    <li className="sticky top-0 h-svh px-3 pt-24 sm:px-6">
      <motion.article
        style={{ scale, marginTop: `${index * 0.9}rem` }}
        className={`mx-auto flex h-[calc(100svh-11.5rem)] max-h-[42rem] max-w-7xl origin-top flex-col overflow-hidden rounded-3xl shadow-[0_-12px_40px_rgb(6_20_15/0.25)] lg:grid lg:grid-cols-[1fr_1.15fr] ${COLOURS[item.colour]}`}
      >
        <div className="flex flex-col justify-between gap-4 p-7 lg:p-12">
          <h3 className="display text-[clamp(1.6rem,4vw,3.75rem)]">{item.title}</h3>
          <p className="max-w-sm text-base font-medium lg:text-lg">{item.text}</p>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="scale-105 object-cover"
          />
        </div>
      </motion.article>
    </li>
  );
}

export function Showcase({ title, items }: { title: string; items: Item[] }) {
  const stack = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });

  return (
    <section id="brand" className="bg-leaf pt-24 text-white lg:pt-32">
      <h2 className="display px-5 text-[clamp(2rem,5.5vw,5rem)] text-cream sm:px-10">{title}</h2>
      <ul ref={stack}>
        {items.map((item, i) => (
          <StackCard key={i} item={item} index={i} last={items.length - 1} progress={scrollYProgress} />
        ))}
      </ul>
    </section>
  );
}
