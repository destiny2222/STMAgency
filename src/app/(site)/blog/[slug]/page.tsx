import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { Cta } from "@/components/Cta";
import { formatDate, getPost, getPosts, picture } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// Posts added later are built the first time someone opens them.
export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

async function findPost(params: Props["params"]) {
  return (await getPost((await params).slug)) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.summary;
  const url = `/blog/${post.slug}`;
  const image = picture(post.image);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      publishedTime: post.publishedAt,
      images: image ? [image.src] : [],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await findPost(params);
  const image = picture(post.image);

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 pb-28 pt-32 lg:pb-40 lg:pt-44">
        <Link href="/blog" className="font-bold text-cream underline underline-offset-8">
          All posts
        </Link>
        <h1 className="mt-8 font-wide text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.1]">{post.title}</h1>
        <time dateTime={post.publishedAt} className="mt-5 block font-semibold text-white/70">
          {formatDate(post.publishedAt)}
        </time>
        {image && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl bg-night-soft">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 768px) 728px, 100vw" className="object-cover" />
          </div>
        )}
        <RichText data={post.content} className="post-body mt-12" />
      </article>
      <Cta />
    </>
  );
}
