import { headers } from 'next/headers';
import type { Metadata } from "next";
import { Geist, Manrope } from "next/font/google";
import "./globals.css";

const body = Geist({ variable: "--font-body", subsets: ["latin", "latin-ext"] });
const display = Manrope({ variable: "--font-display", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vietnamlawyer.ai"),
  title: { default: "VietnamLawyer.ai | Lawyer-led Legal Services & AI Operations", template: "%s | Franc Liu" },
  description: "Franc Liu is a lawyer, senior partner and USC graduate helping international businesses address legal decisions in Vietnam. He combines cross-border legal judgment with finance and operating experience, using AI to support research, document review and legal workflows under professional supervision.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "VietnamLawyer.ai | Lawyer-led Legal Services & AI Operations",
    description: "Lawyer-led legal services for businesses in Vietnam and AI deployment for law firms.",
    url: "https://vietnamlawyer.ai",
    siteName: "Franc Liu",
    images: [{ url: "/og-legal-counselor.png", width: 1200, height: 630 }],
    type: "website",
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={(await headers()).get("x-site-language") === "vi" ? "vi" : "en"}>
      <body className={`${body.variable} ${display.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          { '@context': 'https://schema.org', '@type': 'WebSite', '@id': 'https://vietnamlawyer.ai/#website', url: 'https://vietnamlawyer.ai/', name: 'VietnamLawyer.ai — Lawyer-led Legal Services & AI Operations', inLanguage: ['en', 'vi'], publisher: { '@id': 'https://vietnamlawyer.ai/about-franc-liu#person' } },
          { '@context': 'https://schema.org', '@type': 'Person', '@id': 'https://vietnamlawyer.ai/about-franc-liu#person', name: 'Franc Liu', alternateName: '刘锋', url: 'https://vietnamlawyer.ai/about-franc-liu', image: 'https://vietnamlawyer.ai/franc-liu-speaking.jpg', jobTitle: 'Senior Partner & Co-Managing Partner', sameAs: ['https://www.linkedin.com/in/francliu/'], alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Southern California', url: 'https://www.usc.edu/' }, affiliation: { '@type': 'LegalService', '@id': 'https://vietnamlawyers.ai/#organization', name: 'Công ty Luật TNHH Hòa Nghĩa Quan Đạt (Việt Nam)', url: 'https://vietnamlawyers.ai/' } },
        ]).replace(/</g, '\\u003c') }} />
        {children}
      </body>
    </html>
  );
}
