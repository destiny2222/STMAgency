import type { Metadata } from "next";
import { Work } from "@/components/Work";
import { Cta } from "@/components/Cta";

export const metadata: Metadata = {
  title: "Our work",
  description: "See marketing plans and branding work by PPP Creative Media, a marketing agency in Manchester.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Work />
      <Cta />
    </>
  );
}
