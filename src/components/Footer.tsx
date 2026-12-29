import Image from "next/image";
import { CONTACT_EMAIL, NAV_LINKS } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-night px-5 py-16 sm:px-10">
      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
        <Image src="/brand/logo-light.png" alt="PPP Creative Media" width={163} height={80} />
        <nav className="flex flex-wrap gap-x-8 gap-y-3 font-semibold text-white/80">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-cream">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60">
        <p>© {new Date().getFullYear()} PPP Creative Media. All rights reserved.</p>
        <p>Manchester, UK</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
