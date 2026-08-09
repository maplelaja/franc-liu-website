import type { Metadata } from "next";
import { Geist, Manrope } from "next/font/google";
import "./globals.css";

const body = Geist({ variable: "--font-body", subsets: ["latin", "latin-ext"] });
const display = Manrope({ variable: "--font-display", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vietnamlawyer.ai"),
  title: { default: "Franc Liu | Vietnam Business & AI", template: "%s | Franc Liu" },
  description: "Franc Liu connects cross-border law, finance, operations, investment and responsible AI to help international businesses make and execute better decisions in Vietnam.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Franc Liu | Vietnam Business & AI",
    description: "Better Vietnam expansion decisions—across law, finance, operations and AI.",
    url: "https://vietnamlawyer.ai",
    siteName: "Franc Liu",
    images: [{ url: "/og-franc-liu.png", width: 1728, height: 910 }],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
