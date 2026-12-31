import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { getServices, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell PPP Creative Media what you are working on and how we can help your business grow.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, { services }] = await Promise.all([getSettings(), getServices()]);

  return (
    <div className="pt-24">
      <Contact email={settings.email} text={settings.contactText} services={services.map((service) => service.title)} />
    </div>
  );
}
