import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Simple marketing, branding and website tips for growing businesses, from PPP Creative Media in Manchester.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <section className="px-5 pb-28 pt-32 sm:px-10 lg:pb-40 lg:pt-44">
        <h1 className="display text-[clamp(2.5rem,8vw,7.5rem)]">
          The <span className="text-cream">blog</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg font-medium text-white/80">
          Simple tips to help your business get noticed and grow.
        </p>
        <ul className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} heading="h2" />
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}
