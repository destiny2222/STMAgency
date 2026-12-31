import type { Metadata } from "next";
import { Process } from "@/components/Process";
import { Cta } from "@/components/Cta";
import { getProcess } from "@/lib/content";

export const metadata: Metadata = {
  title: "How we work",
  description: "Listen, sharpen, launch: the three simple steps PPP Creative Media follows on every project.",
  alternates: { canonical: "/how-we-work" },
};

export default async function HowWeWorkPage() {
  const { steps } = await getProcess();

  return (
    <>
      <Process steps={steps.map(({ title, text }) => ({ title, text }))} />
      <Cta />
    </>
  );
}
