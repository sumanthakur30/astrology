import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_Devanagari, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { getPandit, getSettings } from "@/lib/store";
import { JsonLd } from "@/lib/schema";
import { getLocale } from "@/lib/i18n/locale-server";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-body",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "600", "700"],
  variable: "--font-deva",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(settings.siteUrl || "https://jhaastro.com"),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.seoDescription,
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      url: settings.siteUrl,
      siteName: settings.siteName,
      type: "website",
      images: settings.ogImage ? [settings.ogImage] : undefined,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [settings, pandit, locale] = await Promise.all([getSettings(), getPandit(), getLocale()]);
  return (
    <html lang={locale}>
      <body className={`${display.variable} ${body.variable} ${devanagari.variable} antialiased`}>
        <JsonLd settings={settings} pandit={pandit} />
        {children}
      </body>
    </html>
  );
}
