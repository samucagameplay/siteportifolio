import type { Metadata } from "next";

import "./globals.css";




export const metadata: Metadata = {
  title: "Samuel Felipe Dev",
  description: "Ta precisando de um dev? Me chama no whatsapp ou no email.",
  keywords: ["Samuel Felipe", "Dev", "Full Stack", "Frontend", "Backend", "React", "Node.js", "Next.js", "Tailwind", "TypeScript", "JavaScript", "HTML", "CSS",
    "landing page", "criar site", "desenvolvedor web", "desenvolvedor full stack", "desing"
  ],
  authors: [{ name: "Samuel Felipe", url: "https://www.samuelfelipedev.com.br" }],
  creator: "Samuel Felipe",
  publisher: "Samuel Felipe",
  openGraph: {
    title: "Samuel Felipe Dev",
    description: "Ta precisando de um dev? Me chama no whatsapp ou no email.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Felipe Dev",
    description: "Ta precisando de um dev? Me chama no whatsapp ou no email.",
    images: ["https://www.samuelfelipe.com.br/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  manifest: "/manifest.json",
  alternates: {
    canonical: "https://www.samuelfelipedev.com.br",
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className="bg-black"
      >
        {children}
      </body>
    </html>
  );
}
