import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { resendAdapter } from "@payloadcms/email-resend";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media } from "./collections/Media";
import { Posts } from "./collections/Posts";
import { Projects } from "./collections/Projects";
import { Users } from "./collections/Users";
import { SITE_URL } from "./data/site";
import { FounderPage, Home, ProcessPage, ServicesPage, Settings } from "./globals";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;
const databaseUrl = env.DATABASE_URL || env.POSTGRES_URL;

const missing = [
  !databaseUrl && "DATABASE_URL",
  !env.PAYLOAD_SECRET && "PAYLOAD_SECRET",
  // Vercel throws away files saved to its disk, so pictures need Blob storage there.
  env.VERCEL && !env.BLOB_READ_WRITE_TOKEN && "BLOB_READ_WRITE_TOKEN",
].filter(Boolean);
if (missing.length) throw new Error(`Missing settings: ${missing.join(", ")}. See .env.example.`);

// "PPP website <hello@example.com>" -> name and address
const [, fromName, fromAddress] = /^(.*?)\s*<(.+)>$/.exec(env.CONTACT_FROM || "") ?? [];

// The addresses the site runs on. "Forgot password" links are only made for these.
const origins = [
  SITE_URL,
  SITE_URL.replace("://", "://www."),
  "http://localhost:3000",
  ...[env.VERCEL_PROJECT_PRODUCTION_URL, env.VERCEL_BRANCH_URL, env.VERCEL_URL].flatMap((host) => (host ? `https://${host}` : [])),
];

export default buildConfig({
  secret: env.PAYLOAD_SECRET!,
  cors: origins,
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: " | PPP Creative Media" },
  },
  collections: [Posts, Media, Projects, Users],
  globals: [Home, ServicesPage, ProcessPage, FounderPage, Settings],
  editor: lexicalEditor(),
  sharp,
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: databaseUrl },
    migrationDir: path.resolve(dirname, "migrations"),
    // Database changes always go through migration files, so local and live stay the same.
    push: false,
  }),
  // Used for "forgot password" emails.
  email: env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: env.RESEND_API_KEY,
        defaultFromName: fromName || "PPP website",
        defaultFromAddress: fromAddress || "onboarding@resend.dev",
      })
    : undefined,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      token: env.BLOB_READ_WRITE_TOKEN,
      // Sends files straight from the browser, because Vercel limits upload size.
      clientUploads: true,
      collections: { media: { disablePayloadAccessControl: true } },
    }),
  ],
});
