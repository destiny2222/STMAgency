import type { CollectionConfig } from "payload";
import { refreshSite } from "@/lib/refreshSite";

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: "Project", plural: "Our work" },
  orderable: true, // drag to reorder in the list
  admin: { useAsTitle: "title", defaultColumns: ["title", "client"], group: "Pages" },
  access: { read: () => true },
  hooks: { afterChange: [refreshSite], afterDelete: [refreshSite] },
  fields: [
    { name: "client", type: "text", required: true },
    { name: "title", type: "text", required: true },
    { name: "text", type: "textarea", required: true },
    {
      name: "image",
      label: "Picture",
      type: "upload",
      relationTo: "media",
      admin: { description: "Projects without a picture get a cream card instead, with the big words below." },
    },
    {
      type: "row",
      fields: [
        { name: "bigText", label: "Big number or word", type: "text", maxLength: 4, admin: { description: "For example: 90" } },
        { name: "bigLabel", label: "Words under it", type: "text", maxLength: 20, admin: { description: "For example: day plan" } },
      ],
    },
  ],
};
