// Fills an empty admin with the site's original text and pictures.
// Runs on every Vercel build, but does nothing once the content is there.
import path from "node:path";
import { commitTransaction, createLocalReq, getPayload, initTransaction, killTransaction } from "payload";
import config from "@payload-config";
import { FOUNDER, PILLARS, PILLARS_INTRO, POSTS, SERVICES, SHOWCASE, STEPS, STORY, type SeedPost } from "./content";

const text = (value: string) => ({ type: "text", version: 1, text: value, format: 0, detail: 0, mode: "normal", style: "" });
type Node = { type: string; version: number; [key: string]: unknown };

const block = (type: string, children: Node[], extra = {}) => ({
  type,
  version: 1,
  children,
  direction: "ltr" as const,
  format: "" as const,
  indent: 0,
  ...extra,
});

// Turns a post into the format the blog editor uses.
function richText(post: SeedPost) {
  const paragraph = (value: string) => block("paragraph", [text(value)], { textFormat: 0, textStyle: "" });
  const children = [
    paragraph(post.intro),
    ...post.sections.flatMap((section) => [
      block("heading", [text(section.heading)], { tag: "h2" }),
      ...section.text.map(paragraph),
      ...(section.list
        ? [
            block(
              "list",
              section.list.map((item, i) => block("listitem", [text(item)], { value: i + 1 })),
              { listType: "bullet", tag: "ul", start: 1 },
            ),
          ]
        : []),
    ]),
  ];
  return { root: block("root", children) };
}

const payload = await getPayload({ config });
const existing = await payload.findGlobal({ slug: "settings" });

if (existing.createdAt) {
  payload.logger.info("The admin already has content, so nothing was added.");
  process.exit(0);
}

// All or nothing: if one step fails, the database is left empty.
const req = await createLocalReq({ context: { skipRefresh: true } }, payload);
await initTransaction(req);

try {
  const pictures = new Map<string, number>();
  for (const { src, alt } of SHOWCASE) {
    const filePath = path.join(process.cwd(), "public", src);
    pictures.set(src, (await payload.create({ collection: "media", data: { alt }, filePath, req })).id);
  }
  const image = (src: string) => {
    const id = pictures.get(src);
    if (!id) throw new Error(`No picture for ${src}`);
    return id;
  };

  await payload.updateGlobal({
    slug: "home",
    req,
    data: {
      headline: [{ text: "We build" }, { text: "brands", highlight: true }, { text: "people choose" }],
      intro: "A full-service marketing agency based in Manchester, working with businesses in the UK and around the world.",
      heroImage: image("/brand/office.jpg"),
      story: STORY,
      pillarsIntro: PILLARS_INTRO,
      pillars: PILLARS.map((pillar, i) => ({
        title: pillar.title,
        text: pillar.text,
        points: pillar.points.map((point) => ({ text: point })),
        image: image(["/brand/brand-cap.jpg", "/brand/brand-bag.jpg", "/brand/media-outlet.jpg"][i]),
      })),
      showcaseTitle: "Our brand, out loud",
      showcase: SHOWCASE.map(({ title, text, colour, src }) => ({ title, text, colour, image: image(src) })),
    },
  });

  await payload.updateGlobal({
    slug: "services-page",
    req,
    data: {
      intro: "We mix good design with smart tech to help your business grow, with creative and tech under one roof.",
      services: SERVICES.map((service) => ({ ...service, tags: service.tags?.map((tag) => ({ text: tag })) })),
    },
  });

  await payload.updateGlobal({ slug: "process-page", req, data: { steps: STEPS } });

  await payload.updateGlobal({
    slug: "founder-page",
    req,
    data: {
      name: FOUNDER.name,
      fullName: FOUNDER.fullName,
      bio: FOUNDER.bio.join("\n\n"),
      credentials: FOUNDER.credentials.map((item) => ({ text: item })),
    },
  });

  await payload.create({
    collection: "projects",
    req,
    data: {
      client: "UK home care company",
      title: "Marketing plan",
      text: "A clear 90-day marketing plan to help a UK home care business reach more families and get noticed locally.",
      bigText: "90",
      bigLabel: "day plan",
    },
  });
  await payload.create({
    collection: "projects",
    req,
    data: {
      client: "PPP Creative Media",
      title: "Brand look",
      text: "Our own logo, colours and full brand style, designed from scratch.",
      image: image("/brand/brand-bag.jpg"),
    },
  });

  for (const post of POSTS) {
    await payload.create({
      collection: "posts",
      req,
      data: {
        title: post.title,
        slug: post.slug,
        generateSlug: false,
        summary: post.summary,
        image: image(post.image),
        content: richText(post),
        publishedAt: new Date(post.date).toISOString(),
        _status: "published",
      },
    });
  }

  // Saved last, because it marks the content as added.
  await payload.updateGlobal({
    slug: "settings",
    req,
    data: {
      email: "hello@pppcreativemedia.com",
      location: "Manchester, UK",
      contactText: "Tell us what you are working on and where you want more enquiries.",
      ctaTitle: "Got a project in mind?",
      socialLinks: [],
    },
  });

  await commitTransaction(req);
  payload.logger.info("The site's text, pictures and blog posts were added to the admin.");
  process.exit(0);
} catch (error) {
  await killTransaction(req);
  payload.logger.error(error);
  process.exit(1);
}
