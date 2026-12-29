"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const ITEMS = [
  {
    src: "/brand/podcast-studio.jpg",
    title: "Three Ps, one mark",
    text: "Layered P shapes sit inside a hexagon like stacked media frames, pointing forward. One each for People, Positioning and Pipeline.",
    alt: "PPP Creative Media logo in deep green on a cream background",
    style: "bg-cream text-brand",
  },
  {
    src: "/brand/media-outlet.jpg",
    title: "The podcast set",
    text: "Two chairs, two mics and room for a proper conversation.",
    alt: "Two armchairs and microphones arranged as a podcast set",
    style: "bg-white text-brand",
  },
  {
    src: "/brand/brand-cap.jpg",
    title: "Out in the field",
    text: "Our name on the mic, wherever the story is.",
    alt: "Handheld microphone with a PPP Creative Media flag",
    style: "bg-cream text-brand",
  },
  {
    src: "/brand/brand-bag.jpg",
    title: "Carried around",
    text: "The emblem on its own, big enough to spot across a street.",
    alt: "Green tote bag printed with the PPP emblem",
    style: "bg-night text-cream",
  },
  {
    src: "/brand/brand-tshirt.jpg",
    title: "Worn with pride",
    text: "The full logo, kept simple on plain white.",
    alt: "White T-shirt with the PPP Creative Media logo",
    style: "bg-brand text-white",
  },
  {
    src: "/brand/office.jpg",
    title: "At the front door",
    text: "The same green and the same mark, from the moment you walk in.",
    alt: "PPP Creative Media reception area",
    style: "bg-white text-brand",
  },
];

const LAST = ITEMS.length - 1;

function StackCard({ item, index, progress }: { item: (typeof ITEMS)[number]; index: number; progress: MotionValue<number> }) {
  const reduced = useReducedMotion();
  // Once a card is pinned, it shrinks a little more for every card that lands on top of it.
  const scale = useTransform(progress, [Math.min(index / LAST, 0.999), 1], [1, reduced ? 1 : 1 - (LAST - index) * 0.045]);

  return (
    <li className="sticky top-0 h-svh px-3 pt-24 sm:px-6">
      <motion.article
        style={{ scale, marginTop: `${index * 0.9}rem` }}
        className={`mx-auto flex h-[calc(100svh-11.5rem)] max-h-[42rem] max-w-7xl origin-top flex-col overflow-hidden rounded-3xl shadow-[0_-12px_40px_rgb(6_20_15/0.25)] lg:grid lg:grid-cols-[1fr_1.15fr] ${item.style}`}
      >
        <div className="flex flex-col justify-between gap-4 p-7 lg:p-12">
          <h3 className="display text-[clamp(1.6rem,4vw,3.75rem)]">{item.title}</h3>
          <p className="max-w-sm text-base font-medium lg:text-lg">{item.text}</p>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="scale-105 object-cover"
          />
        </div>
      </motion.article>
    </li>
  );
}

export function Showcase() {
  const stack = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });

  return (
    <section id="brand" className="bg-leaf pt-24 text-white lg:pt-32">
      <h2 className="display px-5 text-[clamp(2rem,5.5vw,5rem)] text-cream sm:px-10">Our brand, out loud</h2>
      <ul ref={stack}>
        {ITEMS.map((item, i) => (
          <StackCard key={item.src} item={item} index={i} progress={scrollYProgress} />
        ))}
      </ul>
    </section>
  );
}
