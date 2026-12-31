// The first version of the site's text. It is copied into the admin once, by index.ts.
// After that, edit everything at /admin. Changes here have no effect.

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
    title: "Websites, CRMs & Portals",
    text: "We build websites, easy-to-use customer portals and simple tools to help you track leads and run your business.",
  },
  {
    title: "Growth & Marketing Plans",
    text: "We create clear, step-by-step plans to help you reach more people and grow your sales.",
  },
  {
    title: "Paid Social & Search Ads",
    text: "We run paid ads on social media and search engines that bring more customers straight to you.",
    tags: ["Facebook", "Instagram", "Google", "TikTok", "LinkedIn"],
  },
];

export const PILLARS_INTRO =
  "Everything we do comes down to three things: reaching the right people, helping you stand out and bringing in more sales.";

export const PILLARS = [
  {
    title: "People",
    text: "We help you reach the right people, the ones who actually want what you sell.",
    points: ["Find your customers", "Learn what they care about", "Talk to them like people"],
  },
  {
    title: "Positioning",
    text: "We make it clear what sets you apart, so nobody mistakes you for a competitor.",
    points: ["Look professional", "Have your own style", "Stand out from the rest"],
  },
  {
    title: "Pipeline",
    text: "We turn attention into regular enquiries and sales.",
    points: ["Ads that bring in sales", "Pages that get enquiries", "New leads, again and again"],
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

export const STEPS = [
  { title: "Listen", text: "We start with who your buyers are and what they care about." },
  { title: "Sharpen", text: "We define what sets you apart and give it a clear look and voice." },
  { title: "Launch", text: "We put your campaigns to work to bring in enquiries." },
];

export const SHOWCASE = [
  {
    src: "/brand/podcast-studio.jpg",
    title: "Three Ps, one mark",
    text: "Layered P shapes sit inside a hexagon like stacked media frames, pointing forward. One each for People, Positioning and Pipeline.",
    alt: "PPP Creative Media logo in deep green on a cream background",
    colour: "cream" as const,
  },
  {
    src: "/brand/media-outlet.jpg",
    title: "The podcast set",
    text: "Two chairs, two mics and room for a proper conversation.",
    alt: "Two armchairs and microphones arranged as a podcast set",
    colour: "white" as const,
  },
  {
    src: "/brand/brand-cap.jpg",
    title: "Out in the field",
    text: "Our name on the mic, wherever the story is.",
    alt: "Handheld microphone with a PPP Creative Media flag",
    colour: "cream" as const,
  },
  {
    src: "/brand/brand-bag.jpg",
    title: "Carried around",
    text: "The emblem on its own, big enough to spot across a street.",
    alt: "Green tote bag printed with the PPP emblem",
    colour: "dark" as const,
  },
  {
    src: "/brand/brand-tshirt.jpg",
    title: "Worn with pride",
    text: "The full logo, kept simple on plain white.",
    alt: "White T-shirt with the PPP Creative Media logo",
    colour: "green" as const,
  },
  {
    src: "/brand/office.jpg",
    title: "At the front door",
    text: "The same green and the same mark, from the moment you walk in.",
    alt: "PPP Creative Media reception area",
    colour: "white" as const,
  },
];

export type SeedPost = {
  slug: string;
  title: string;
  date: string; // year-month-day
  summary: string; // shown on the blog page and in Google results
  image: string; // a picture inside the public folder
  intro: string;
  sections: { heading: string; text: string[]; list?: string[] }[];
};

export const POSTS: SeedPost[] = [
  {
    slug: "does-my-small-business-need-a-crm",
    title: "What is a CRM, and does your small business need one?",
    date: "2027-01-01",
    summary: "A CRM keeps your customers and leads in one place. Here is how to tell if you need one yet.",
    image: "/brand/office.jpg",
    intro:
      "CRM stands for customer relationship management. That sounds complicated, but the idea is simple: it is one place to keep track of everyone who buys from you, or might buy from you.",
    sections: [
      {
        heading: "What a CRM does",
        text: ["Think of it as a smart address book. For each person, you can see:"],
        list: [
          "Who they are and how to reach them",
          "What they asked about and when",
          "What you last said to them",
          "What needs to happen next",
        ],
      },
      {
        heading: "Signs you need one",
        text: ["A notebook or spreadsheet is fine when you are starting out. It may be time to move on if:"],
        list: [
          "You forget to reply to enquiries",
          "Customer details are spread across emails, WhatsApp and paper",
          "Two people on your team contact the same customer without knowing",
          "You can't say how many leads you had last month",
        ],
      },
      {
        heading: "When you can wait",
        text: [
          "If you only have a few customers and you never lose track of them, you don't need a CRM yet. Keep a tidy spreadsheet with names, contact details and next steps. It will be easy to move over later.",
        ],
      },
      {
        heading: "Start small",
        text: [
          "The best CRM is the one your team will actually use. Start with the basics: contacts, enquiries and reminders. Add more only when you need it.",
        ],
      },
    ],
  },
  {
    slug: "signs-your-website-is-losing-customers",
    title: "5 signs your website is losing you customers",
    date: "2027-01-01",
    summary: "People visit your website but don't get in touch? Check for these five common problems.",
    image: "/brand/media-outlet.jpg",
    intro:
      "Your website is often the first place people meet your business. If something gets in their way, they may leave without telling you why. Here are five things to check today.",
    sections: [
      {
        heading: "1. It isn't clear what you do",
        text: [
          "Show your home page to someone who doesn't know your business. After a few seconds, ask them what you sell and who it is for. If they can't tell you, rewrite the first lines in plain words.",
        ],
      },
      {
        heading: "2. It is slow",
        text: [
          "Open your site on your phone using mobile data, not Wi-Fi. If you get bored waiting, so will your customers. Very large pictures are a common cause.",
        ],
      },
      {
        heading: "3. It is hard to use on a phone",
        text: ["Try to do everything a customer would do, using only your phone. Look out for:"],
        list: ["Text that is too small to read", "Buttons that are hard to tap", "Forms with too many boxes to fill in"],
      },
      {
        heading: "4. There is no clear next step",
        text: [
          "Every page should tell people what to do next, such as call, book or send a message. Pick one main action and make the button easy to find.",
        ],
      },
      {
        heading: "5. It looks out of date",
        text: [
          "Old prices, old offers and old photos make people wonder if you are still open. Set a reminder to check your site every few months.",
        ],
      },
    ],
  },
  {
    slug: "simple-90-day-marketing-plan",
    title: "How to make a simple 90-day marketing plan",
    date: "2027-01-01",
    summary: "Not sure where to start with marketing? Break it into three months, with one clear job for each.",
    image: "/brand/podcast-studio.jpg",
    intro:
      "Marketing feels easier when you know what you are doing this month. Ninety days is long enough to learn something useful, and short enough to stay focused.",
    sections: [
      {
        heading: "Before you start: pick one goal",
        text: [
          "Choose one thing you want more of, such as phone calls, bookings or online sales. Write down how many you get now, so you can see what changes.",
        ],
      },
      {
        heading: "Month 1: get the basics right",
        text: ["Make sure people like what they find when they look you up."],
        list: [
          "Write down who your best customers are and what they need",
          "Update your website and social media pages",
          "Fill in your Google Business Profile if you serve local customers",
        ],
      },
      {
        heading: "Month 2: show up often",
        text: [
          "Choose one or two places where your customers already spend time. Post useful tips, answer common questions and show your work. Pick a pace you can keep up.",
        ],
      },
      {
        heading: "Month 3: test and improve",
        text: [
          "Look at what brought in the most enquiries and do more of it. This is also a good time to try a small ad budget behind a message that is already working.",
        ],
      },
      {
        heading: "At the end, look back",
        text: [
          "Compare your numbers with the ones you wrote down at the start. Keep what worked, drop what didn't and plan the next 90 days.",
        ],
      },
    ],
  },
];
