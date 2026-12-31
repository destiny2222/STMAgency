import { slugField, type CollectionConfig, type Where } from "payload";
import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
  UploadFeature,
} from "@payloadcms/richtext-lexical";
import { refreshSite } from "@/lib/refreshSite";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Blog post", plural: "Blog posts" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "_status", "publishedAt"],
    group: "Blog and pictures",
  },
  defaultSort: "-publishedAt",
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    // Visitors only ever get posts that are published and whose date has arrived.
    read: ({ req }) => {
      if (req.user) return true;
      const live: Where = {
        and: [{ _status: { equals: "published" } }, { publishedAt: { less_than_equal: new Date().toISOString() } }],
      };
      return live;
    },
  },
  hooks: { afterChange: [refreshSite], afterDelete: [refreshSite] },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "summary",
      type: "textarea",
      required: true,
      maxLength: 300,
      admin: { description: "One or two sentences, shown on the blog page and in Google results." },
    },
    { name: "image", label: "Main picture", type: "upload", relationTo: "media", required: true },
    {
      name: "content",
      type: "richText",
      required: true,
      editor: lexicalEditor({
        features: [
          FixedToolbarFeature(),
          InlineToolbarFeature(),
          ParagraphFeature(),
          HeadingFeature({ enabledHeadingSizes: ["h2", "h3"] }),
          BoldFeature(),
          ItalicFeature(),
          LinkFeature({ enabledCollections: [] }),
          UnorderedListFeature(),
          OrderedListFeature(),
          BlockquoteFeature(),
          UploadFeature({ enabledCollections: ["media"] }),
        ],
      }),
    },
    {
      name: "publishedAt",
      label: "Publish date",
      type: "date",
      required: true,
      index: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime", displayFormat: "d MMM yyyy, HH:mm" },
        description: "To schedule a post, pick a future date and press Publish. It appears within 10 minutes of that time.",
      },
    },
    slugField({ position: "sidebar" }),
    {
      type: "collapsible",
      label: "Google search (optional)",
      admin: { initCollapsed: true },
      fields: [
        { name: "seoTitle", label: "Google title", type: "text", admin: { description: "Leave empty to use the post title." } },
        {
          name: "seoDescription",
          label: "Google description",
          type: "textarea",
          admin: { description: "Leave empty to use the summary. Around 150 characters works best." },
        },
      ],
    },
  ],
};
