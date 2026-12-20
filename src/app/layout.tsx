import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import { site } from "@/data/site";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});


const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-plex-mono",
  // Só aparece no trecho de código, então não disputa o carregamento.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Samuel Felipe Dev: programação, sites e sistemas",
    template: "%s | Samuel Felipe",
  },
  description:
    "Samuel Felipe é desenvolvedor, ensina programação no Instagram e faz sites e sistemas web. Veja os links, aprenda um conceito e peça um orçamento.",
  authors: [{ name: site.nome, url: site.url }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
  },
  verification: { google: site.googleVerificacao || undefined },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#121316" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {site.umamiId && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={site.umamiId}
            data-domains="www.samuelfelipedev.com.br"
          />
        )}
      </body>
    </html>
  );
}
