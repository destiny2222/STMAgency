// The text of the site is edited at /admin. Only the web address and menu live here.

// The live web address. Search engines use it in the sitemap.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pppcreativemedia.com";

export const NAV_LINKS = [
  { label: "What we do", href: "/services" },
  { label: "Our work", href: "/work" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Founder", href: "/founder" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
