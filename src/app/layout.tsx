import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://jane-filipo.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jane Felipo — Beauty, Consultoria & Comunidade Internacional",
    template: "%s · Jane Felipo",
  },
  description:
    "Plataforma multissectorial de Jane Felipo: procedimentos premium de beleza, consultoria executiva, formação certificada e uma comunidade global para mulheres que constroem legado.",
  keywords: [
    "Jane Felipo",
    "micropigmentação",
    "remoção micropigmentação",
    "beleza premium",
    "consultoria",
    "mentoria",
    "formação",
    "comunidade",
    "Portugal",
    "Brasil",
  ],
  authors: [{ name: "Jane Felipo" }],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: SITE_URL,
    title: "Jane Felipo — Beauty, Consultoria & Comunidade",
    description:
      "Da especialista à fundadora de uma plataforma global. Beleza, consultoria, formação e comunidade premium.",
    siteName: "Jane Felipo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jane Felipo — Beauty, Consultoria & Comunidade",
    description:
      "Da especialista à fundadora de uma plataforma global. Beleza, consultoria, formação e comunidade.",
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-PT"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
