import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Services } from "@/components/Services";
import { Pillars } from "@/components/Pillars";
import { Work } from "@/components/Work";
import { Showcase } from "@/components/Showcase";
import { Process } from "@/components/Process";
import { Founder } from "@/components/Founder";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <MotionProvider>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <Services />
        <Pillars />
        <Work />
        <Showcase />
        <Process />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
