import type { Metadata } from "next";
import { SITE_URL } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Milagros Alvarez | Fullstack Developer",
  description: "Portfolio de Milagros Alvarez, Desarrolladora Fullstack en Bord LATAM con experiencia en NestJS, TypeScript, Playwright, Tailwind CSS, Jest, AWS y Docker.",
  keywords: ["Milagros Alvarez", "Desarrolladora de Software", "Fullstack", "Tandil", "Argentina", "Java", "Python", "TypeScript", "NestJS", "Playwright"],
  openGraph: {
    title: "Milagros Alvarez | Fullstack Developer",
    description: "Desarrolladora Fullstack en Bord LATAM. NestJS, TypeScript, Playwright, Tailwind CSS, Jest, AWS y Docker.",
    type: "website",
    locale: "es_AR",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✨</text></svg>",
  },
  verification: {
    google: "5XxYTljI-V7ytErFMbV1yrAL6QzawUMcHoEZhvU7iHg",
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
        {modal}
      </body>
    </html>
  );
}