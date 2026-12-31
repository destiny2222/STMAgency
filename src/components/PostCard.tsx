import Image from "next/image";
import Link from "next/link";
import { formatDate, picture } from "@/lib/content";
import type { Post } from "@/payload-types";

export function PostCard({ post, heading: Heading = "h3" }: { post: Pick<Post, "slug" | "title" | "summary" | "image" | "publishedAt">; heading?: "h2" | "h3" }) {
  const image = picture(post.image);
  return (
    <li>
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-night-soft">
          {image && (
            <Image
              src={image.card}
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </div>
        <time dateTime={post.publishedAt} className="mt-6 block text-sm font-semibold text-white/70">
          {formatDate(post.publishedAt)}
        </time>
        <Heading className="mt-2 font-wide text-2xl font-bold leading-tight transition-colors group-hover:text-cream">
          {post.title}
        </Heading>
        <p className="mt-3 font-medium text-white/80">{post.summary}</p>
      </Link>
    </li>
  );
}
