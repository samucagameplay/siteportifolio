import { site } from "@/data/site";

/** Descreve quem é o dono do site para os buscadores (schema.org). */
export const pessoa = {
  "@type": "Person",
  "@id": `${site.url}/#samuel`,
  name: site.nome,
  alternateName: "Samuel Felipe Dev",
  url: site.url,
  image: `${site.url}/foto.png`,
  jobTitle: "Desenvolvedor de software",
  email: `mailto:${site.email}`,
  sameAs: [site.instagram, site.youtube, site.telegram],
};

export function DadosEstruturados({ dados }: { dados: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": dados });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
