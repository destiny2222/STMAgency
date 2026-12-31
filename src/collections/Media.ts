import type { CollectionConfig } from "payload";
import { refreshSite } from "@/lib/refreshSite";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Picture", plural: "Pictures" },
  admin: { group: "Blog and pictures", defaultColumns: ["filename", "alt", "updatedAt"] },
  access: { read: () => true },
  hooks: { afterChange: [refreshSite], afterDelete: [refreshSite] },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp"],
    // Large photos are shrunk on upload so pages stay fast.
    resizeOptions: { width: 2000, withoutEnlargement: true },
    formatOptions: { format: "webp", options: { quality: 82 } },
    imageSizes: [
      { name: "card", width: 900, withoutEnlargement: true, formatOptions: { format: "webp", options: { quality: 80 } } },
    ],
    adminThumbnail: "card",
  },
  fields: [
    {
      name: "alt",
      label: "Describe the picture",
      type: "text",
      required: true,
      admin: { description: "One short sentence. It is read aloud to people who can't see the picture, and helps Google." },
    },
  ],
};
