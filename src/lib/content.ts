import "server-only";
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Media } from "@/payload-types";

// Everything the public pages read from the admin goes through here.

export type Picture = { src: string; card: string; alt: string };

export function picture(media: number | Media): Picture;
export function picture(media: number | Media | null | undefined): Picture | null;
export function picture(media: number | Media | null | undefined): Picture | null {
  if (!media || typeof media === "number" || !media.url) return null;
  return { src: media.url, card: media.sizes?.card?.url || media.url, alt: media.alt };
}

const db = () => getPayload({ config });

export const getHome = cache(async () => (await db()).findGlobal({ slug: "home" }));
export const getProcess = cache(async () => (await db()).findGlobal({ slug: "process-page" }));
export const getFounder = cache(async () => (await db()).findGlobal({ slug: "founder-page" }));
export const getSettings = cache(async () => (await db()).findGlobal({ slug: "settings" }));

export const getServices = cache(async () => {
  const { intro, services } = await (await db()).findGlobal({ slug: "services-page" });
  return {
    intro,
    services: services.map((service) => ({
      anchor: service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      title: service.title,
      text: service.text,
      tags: service.tags?.map((tag) => tag.text) ?? [],
    })),
  };
});

export const getProjects = cache(
  async () => (await (await db()).find({ collection: "projects", sort: "_order", pagination: false })).docs,
);

// overrideAccess: false applies the same rule as any visitor: published, and its date has arrived.
export const getPosts = cache(
  async (limit = 0) =>
    (await (await db()).find({ collection: "posts", overrideAccess: false, sort: "-publishedAt", limit, select: { content: false } })).docs,
);

export const getPost = cache(
  async (slug: string) =>
    (await (await db()).find({ collection: "posts", overrideAccess: false, where: { slug: { equals: slug } }, limit: 1 })).docs[0],
);

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });
}
