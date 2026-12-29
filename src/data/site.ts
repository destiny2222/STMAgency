// The main text of the site lives here.

export const CONTACT_EMAIL = "hello@pppcreativemedia.com";

export const NAV_LINKS = [
  { label: "What we do", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "How we work", href: "#process" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export const STORY =
  "We started with a simple goal: to help brands grow, get noticed and scale up by mixing great creative ideas with modern marketing tools.";

export const SERVICES: { title: string; text: string; tags?: string[] }[] = [
  {
    title: "Branding & Design",
    text: "We design logos, colours and graphics so your business looks great and gets remembered.",
  },
  {
    title: "Video Editing",
    text: "We turn raw clips into clean, eye-catching videos for social media, ads and your website.",
  },
  {
    title: "CRMs & Portals",
    text: "We build easy-to-use customer portals and simple tools to help you track leads and run your business.",
  },
  {
    title: "Growth & Marketing Plans",
    text: "We create clear, step-by-step plans to help you reach more people and grow your sales.",
  },
  {
    title: "All Kinds of Ads",
    text: "We run online ads that bring more customers straight to you.",
    tags: ["Facebook", "Instagram", "Google", "TikTok", "LinkedIn"],
  },
];

// The three Ps, from the brand guide.
export const PILLARS_INTRO =
  "Everything we do is built around three pillars, for audience-led storytelling, sharp market differentiation and measurable revenue flow.";

export const PILLARS = [
  {
    title: "People",
    text: "Connecting businesses with the right audience, and reaching buyers who actually care.",
    points: ["Audience discovery", "Cultural relevance", "Human-centred media"],
  },
  {
    title: "Positioning",
    text: "Making brands stand out with clarity, so nobody mistakes you for a competitor.",
    points: ["Visual authority", "Distinct creative direction", "Unmistakable category separation"],
  },
  {
    title: "Pipeline",
    text: "Turning visibility into consistent enquiries and sales.",
    points: ["Conversion-minded campaigns", "Landing touchpoints", "Repeatable enquiry momentum"],
  },
];

export const FOUNDER = {
  name: "Rukky",
  fullName: "Oghenerukevwe Egere",
  bio: [
    "Rukky is a driven marketer with a Master’s degree in Digital Marketing and a background in Mass Communication. Wanting to work for herself and build her own path, she started PPP Creative Media right after graduating.",
    "Today, she uses her creative and digital marketing skills to help businesses grow and get noticed.",
  ],
  credentials: [
    "Master’s degree in Digital Marketing",
    "Certified Digital Marketing Expert, Digital Marketing Institute",
    "Background in Mass Communication",
  ],
};
