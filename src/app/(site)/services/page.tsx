import type { Metadata } from "next";
import { Services } from "@/components/Services";
import { Cta } from "@/components/Cta";

export const metadata: Metadata = {
  title: "What we do",
  description: "Branding, video editing, websites, CRMs, customer portals, marketing plans, and paid social and search ads from PPP Creative Media in Manchester.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Services />
      <Cta />
    </>
  );
}
