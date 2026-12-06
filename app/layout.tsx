import type { Metadata } from "next";
import { IBM_Plex_Mono, Newsreader } from "next/font/google";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { RESUME_FILE, SITE } from "@/data/site";
import "./globals.css";

// The serif used for every heading, the top bar and card titles.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The "resume" link only goes live once public/resume.pdf exists.
  const resumeHref = existsSync(join(process.cwd(), "public", RESUME_FILE))
    ? `/${RESUME_FILE}`
    : null;

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${plexMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        <div className="min-h-screen flex flex-col bg-light-surface">
          <Header resumeHref={resumeHref} />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
