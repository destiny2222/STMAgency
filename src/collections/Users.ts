import type { CollectionConfig } from "payload";

// The people who can log in at /admin. Everyone here can edit everything.
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Admin user", plural: "Admin users" },
  admin: { useAsTitle: "name", defaultColumns: ["name", "email"], group: "Settings" },
  auth: true,
  fields: [{ name: "name", type: "text", required: true }],
};
