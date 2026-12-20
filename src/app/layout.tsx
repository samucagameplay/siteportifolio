import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Samuel Felipe, sites e sistemas para empresas",
  description:
    "Faço sites e sistemas para empresas e ensino programação no Instagram. Veja meus projetos e me chame no WhatsApp.",
  authors: [{ name: site.nome, url: site.url }],
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={bricolage.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
