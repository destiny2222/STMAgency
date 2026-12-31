import type { Field, GlobalConfig } from "payload";
import { refreshSite } from "@/lib/refreshSite";

const page = (slug: string, label: string, fields: Field[], group = "Pages"): GlobalConfig => ({
  slug,
  label,
  admin: { group },
  access: { read: () => true },
  hooks: { afterChange: [refreshSite] },
  fields,
});

export const Home = page("home", "Home page", [
  {
    type: "tabs",
    tabs: [
      {
        label: "Top of page",
        fields: [
          {
            name: "headline",
            type: "array",
            label: "Headline lines",
            labels: { singular: "Line", plural: "Lines" },
            minRows: 1,
            maxRows: 4,
            required: true,
            fields: [
              { name: "text", type: "text", required: true, maxLength: 24 },
              { name: "highlight", label: "Show in cream", type: "checkbox", defaultValue: false },
            ],
          },
          { name: "intro", label: "Text under the headline", type: "textarea", required: true },
          { name: "heroImage", label: "Main picture", type: "upload", relationTo: "media", required: true },
          { name: "story", label: "Story (lights up as you scroll)", type: "textarea", required: true },
        ],
      },
      {
        label: "Three Ps",
        fields: [
          { name: "pillarsIntro", label: "Introduction", type: "textarea", required: true },
          {
            name: "pillars",
            label: "The three Ps",
            type: "array",
            labels: { singular: "P", plural: "Ps" },
            minRows: 3,
            maxRows: 3,
            required: true,
            fields: [
              { name: "title", type: "text", required: true },
              { name: "text", type: "textarea", required: true },
              {
                name: "points",
                label: "Key points",
                type: "array",
                labels: { singular: "Point", plural: "Points" },
                maxRows: 5,
                fields: [{ name: "text", type: "text", required: true }],
              },
              { name: "image", label: "Picture", type: "upload", relationTo: "media", required: true },
            ],
          },
        ],
      },
      {
        label: "Stacked cards",
        fields: [
          { name: "showcaseTitle", label: "Heading", type: "text", required: true },
          {
            name: "showcase",
            label: "Cards",
            type: "array",
            labels: { singular: "Card", plural: "Cards" },
            minRows: 2,
            maxRows: 8,
            required: true,
            fields: [
              { name: "title", type: "text", required: true },
              { name: "text", type: "textarea", required: true },
              { name: "image", label: "Picture", type: "upload", relationTo: "media", required: true },
              {
                name: "colour",
                type: "select",
                required: true,
                defaultValue: "cream",
                options: [
                  { label: "Cream", value: "cream" },
                  { label: "White", value: "white" },
                  { label: "Green", value: "green" },
                  { label: "Dark", value: "dark" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);

export const ServicesPage = page("services-page", "What we do", [
  { name: "intro", label: "Introduction", type: "textarea", required: true },
  {
    name: "services",
    type: "array",
    labels: { singular: "Service", plural: "Services" },
    minRows: 1,
    required: true,
    admin: { description: "These also fill the home page list and the choices in the contact form." },
    fields: [
      { name: "title", type: "text", required: true },
      { name: "text", type: "textarea", required: true },
      {
        name: "tags",
        type: "array",
        labels: { singular: "Tag", plural: "Tags" },
        fields: [{ name: "text", type: "text", required: true }],
      },
    ],
  },
]);

export const ProcessPage = page("process-page", "How we work", [
  {
    name: "steps",
    type: "array",
    labels: { singular: "Step", plural: "Steps" },
    minRows: 1,
    required: true,
    fields: [
      { name: "title", type: "text", required: true },
      { name: "text", type: "textarea", required: true },
    ],
  },
]);

export const FounderPage = page("founder-page", "Founder", [
  { name: "name", label: "First name", type: "text", required: true },
  { name: "fullName", type: "text", required: true },
  { name: "photo", type: "upload", relationTo: "media", admin: { description: "A tall photo works best." } },
  { name: "bio", type: "textarea", required: true, admin: { rows: 8, description: "Leave an empty line to start a new paragraph." } },
  {
    name: "credentials",
    type: "array",
    labels: { singular: "Credential", plural: "Credentials" },
    fields: [{ name: "text", type: "text", required: true }],
  },
]);

export const Settings = page(
  "settings",
  "Contact and social links",
  [
    { name: "email", label: "Email shown on the site", type: "email", required: true },
    { name: "location", type: "text", required: true },
    { name: "contactText", label: "Text beside the contact form", type: "textarea", required: true },
    { name: "ctaTitle", label: "Heading at the bottom of each page", type: "text", required: true },
    {
      name: "socialLinks",
      type: "array",
      labels: { singular: "Link", plural: "Social links" },
      admin: { description: "Shown at the bottom of every page." },
      fields: [
        { name: "label", label: "Name", type: "text", required: true, admin: { description: "For example: Facebook" } },
        {
          name: "url",
          label: "Full link",
          type: "text",
          required: true,
          validate: (value: string | null | undefined) =>
            /^https?:\/\/[^\s]+\.[^\s]+$/.test(value ?? "") || "Paste the full link, starting with https://",
        },
      ],
    },
  ],
  "Settings",
);
