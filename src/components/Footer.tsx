import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/data/site";
import { getSettings } from "@/lib/content";

export async function Footer() {
  const { email, location, socialLinks } = await getSettings();

  return (
    <footer className="bg-night px-5 py-16 sm:px-10">
      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
        <Image src="/brand/logo-light.png" alt="PPP Creative Media" width={163} height={80} />
        <nav className="flex flex-wrap gap-x-8 gap-y-3 font-semibold text-white/80">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-cream">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60">
        <p>© {Math.max(2027, new Date().getFullYear())} PPP Creative Media. All rights reserved.</p>
        <p>{location}</p>
        {socialLinks && socialLinks.length > 0 && (
          <ul className="flex gap-6">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
      </div>
    </footer>
  );
}
