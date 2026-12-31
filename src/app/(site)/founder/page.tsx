import type { Metadata } from "next";
import { Founder } from "@/components/Founder";
import { Cta } from "@/components/Cta";

export const metadata: Metadata = {
  title: "Meet the founder",
  description: "Meet Rukky, the digital marketer who founded PPP Creative Media in Manchester.",
  alternates: { canonical: "/founder" },
};

export default function FounderPage() {
  return (
    <>
      <Founder />
      <Cta />
    </>
  );
}
