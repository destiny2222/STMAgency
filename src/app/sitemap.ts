import type { MetadataRoute } from "next";
import { NAV_LINKS, SITE_URL } from "@/data/site";
import { getPosts } from "@/lib/content";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: SITE_URL },
    ...NAV_LINKS.map((link) => ({ url: `${SITE_URL}${link.href}` })),
    ...posts.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.updatedAt })),
  ];
}
