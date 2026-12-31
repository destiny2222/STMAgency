import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { ServicesPreview } from "@/components/ServicesPreview";
import { Pillars } from "@/components/Pillars";
import { Showcase } from "@/components/Showcase";
import { PostCard } from "@/components/PostCard";
import { Cta } from "@/components/Cta";
import { getHome, getPosts, picture } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [home, posts] = await Promise.all([getHome(), getPosts(3)]);

  return (
    <>
      <Hero headline={home.headline} intro={home.intro} image={picture(home.heroImage)!} />
      <Manifesto story={home.story} />
      <ServicesPreview />
      <Pillars
        intro={home.pillarsIntro}
        pillars={home.pillars.map((pillar) => ({
          title: pillar.title,
          text: pillar.text,
          points: pillar.points?.map((point) => point.text) ?? [],
          image: picture(pillar.image)!.card,
        }))}
      />
      <Showcase
        title={home.showcaseTitle}
        items={home.showcase.map(({ title, text, colour, image }) => ({ title, text, colour, image: picture(image)! }))}
      />
      {posts.length > 0 && (
        <section className="px-5 py-28 sm:px-10 lg:py-40">
          <h2 className="display text-[clamp(2.5rem,8vw,7.5rem)]">
            From the <span className="text-cream">blog</span>
          </h2>
          <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </ul>
        </section>
      )}
      <Cta />
    </>
  );
}
