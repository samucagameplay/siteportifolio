import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Codigo } from "@/app/_components/codigo";
import {
  DadosEstruturados,
  pessoa,
} from "@/app/_components/dados-estruturados";
import { Pagina } from "@/app/_components/pagina";
import { conceitos } from "@/data/conceitos";
import { metadados } from "@/data/metadados";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return conceitos.map(({ slug }) => ({ slug }));
}

async function buscar(params: Props["params"]) {
  const { slug } = await params;
  return conceitos.find((conceito) => conceito.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const conceito = await buscar(params);
  return metadados({
    titulo: conceito.tituloDaBusca,
    descricao: conceito.resumoDaBusca,
    caminho: `/conceitos/${conceito.slug}`,
    tipo: "article",
  });
}

export default async function PaginaDoConceito({ params }: Props) {
  const conceito = await buscar(params);
  const proximo =
    conceitos[(conceitos.indexOf(conceito) + 1) % conceitos.length];
  const url = `${site.url}/conceitos/${conceito.slug}`;
  const caixa = "mt-5 rounded-xl border border-borda bg-painel";

  return (
    <Pagina>
      <DadosEstruturados
        dados={[
          {
            "@type": "TechArticle",
            headline: conceito.titulo,
            description: conceito.texto,
            url,
            mainEntityOfPage: url,
            inLanguage: "pt-BR",
            author: pessoa,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              ["Início", site.url],
              ["Conceitos", `${site.url}/conceitos`],
              [conceito.titulo, url],
            ].map(([name, item], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item,
            })),
          },
        ]}
      />
      <article>
        <Link
          href="/conceitos"
          className="text-link underline-offset-4 hover:underline"
        >
          Todos os conceitos
        </Link>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
          {conceito.titulo}
        </h1>
        <p className="mt-4 text-lg leading-relaxed">{conceito.texto}</p>
        <Codigo className={caixa}>{conceito.codigo}</Codigo>

        {conceito.secoes.map((secao) => (
          <section key={secao.titulo} className="mt-10">
            <h2 className="text-2xl font-semibold leading-snug tracking-tight">
              {secao.titulo}
            </h2>
            {secao.paragrafos.map((paragrafo) => (
              <p key={paragrafo} className="mt-3 leading-relaxed text-corpo">
                {paragrafo}
              </p>
            ))}
            {secao.codigo && <Codigo className={caixa}>{secao.codigo}</Codigo>}
          </section>
        ))}
      </article>
      <p className="mb-12 mt-12 border-t border-borda pt-6">
        Próximo:{" "}
        <Link
          href={`/conceitos/${proximo.slug}`}
          className="font-medium text-link underline-offset-4 hover:underline"
        >
          {proximo.titulo}
        </Link>
      </p>
    </Pagina>
  );
}
