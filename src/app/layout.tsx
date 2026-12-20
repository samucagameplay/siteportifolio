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
  // Só aparece em detalhes pequenos, então não disputa o carregamento.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Samuel Felipe: comunidade, indicações e redes",
  description:
    "O grupo da comunidade no Telegram, os produtos que eu indico e o meu Instagram.",
  authors: [{ name: site.nome, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0f1113" };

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
