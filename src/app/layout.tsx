import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { cv } from "@/content/cv";

export const metadata: Metadata = {
  metadataBase: new URL(cv.url),
  title: `${cv.name} — Cyber Security & Development`,
  description: `${cv.name}, BSc Cyber Security student at Manchester Metropolitan University. Explore my projects, experience, and skills. Open to placements and internships.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${cv.name} — Cyber Security & Development`,
    description: cv.introduction,
    url: cv.url,
    siteName: cv.domain,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${cv.name}, ${cv.role}`,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
