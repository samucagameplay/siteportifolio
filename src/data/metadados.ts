import type { Metadata } from "next";
import { site } from "./site";

/** Título, descrição, endereço oficial e prévia de compartilhamento. */
export function metadados({
  titulo,
  descricao,
  caminho,
  tipo = "website",
}: {
  titulo: string;
  descricao: string;
  caminho: string;
  tipo?: "website" | "article";
}): Metadata {
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: tipo,
      title: titulo,
      description: descricao,
      url: caminho,
      locale: "pt_BR",
      siteName: site.nome,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${site.nome}. samuelfelipedev.com.br`,
        },
      ],
    },
  };
}
