import type { Metadata, Viewport } from "next";
import "./globals.css";

const defaultSiteUrl =
  process.env.NODE_ENV === "production"
    ? "https://dreamvibes-cinematic.vercel.app"
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl),
  title: { default: "DreamVibes Studio", template: "%s | DreamVibes Studio" },
  description: "DreamVibes Studio transforme l’atmosphère des lieux en expériences visuelles cinématographiques.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0A0D14",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
