import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0b0f19",
};

export const metadata: Metadata = {
  title: "NEXIS Digital — Premium Web Development & Re-Engineering",
  description:
    "NEXIS Digital designs and engineers high-performance, custom digital solutions for German businesses. DSGVO-ready, conversion-driven, and built for lasting results.",
  keywords:
    "Webentwicklung Deutschland, Next.js Agentur, DSGVO-konform, Web Redesign, B2B Webseite, Digitalagentur Berlin",
  openGraph: {
    title: "NEXIS Digital — Premium Web Development & Re-Engineering",
    description:
      "We design and engineer high-performance digital solutions for German businesses. DSGVO-ready, scalable, and conversion-driven.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
