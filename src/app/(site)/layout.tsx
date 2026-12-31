import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/data/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PPP Creative Media | Marketing Agency in Manchester",
    template: "%s | PPP Creative Media",
  },
  description:
    "Full-service marketing agency in Manchester offering branding, video editing, websites, CRMs, customer portals, marketing plans, and paid social and search ads for businesses in the UK and worldwide.",
};

// Pages are rebuilt after every save in the admin. This also refreshes them every
// 10 minutes, so scheduled posts appear.
export const revalidate = 600;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${archivo.variable}`}>
      <body className="font-sans antialiased">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
