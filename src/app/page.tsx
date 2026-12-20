import type { Metadata } from "next";
import Image from "next/image";
import { conceitos } from "@/data/conceitos";
import { destaques, gruposAtivos } from "@/data/grupos";
import { site } from "@/data/site";
import foto from "../../public/foto.png";
import { Compartilhar } from "./_components/compartilhar";
import { Conceito } from "./_components/conceito";
import {
  DadosEstruturados,
  pessoa,
} from "./_components/dados-estruturados";
import { Item } from "./_components/item";
import { FormularioDeOrcamento } from "./_components/orcamento";
import { Rodape } from "./_components/pagina";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="flex min-h-dvh px-5 py-12">
      <DadosEstruturados
        dados={[
          {
            "@type": "WebSite",
            name: site.nome,
            alternateName: "Samuel Felipe Dev",
            url: site.url,
            inLanguage: "pt-BR",
          },
          { "@type": "ProfilePage", url: site.url, mainEntity: pessoa },
        ]}
      />
      <div className="m-auto w-full max-w-[33rem] max-sm:mt-0">
        <header className="flex items-center gap-4">
          <Image
            src={foto}
            alt="Desenho de Samuel Felipe, de óculos redondos e boné virado para trás."
            preload
            sizes="64px"
            className="size-16 rounded-xl"
          />
          <div>
            <h1 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">
              {site.nome}
            </h1>
            {site.frase && <p className="mt-0.5 text-apagado">{site.frase}</p>}
          </div>
        </header>

        <main className="mt-9 space-y-3">
          {destaques.map((item) => (
            <Item key={item.titulo} item={item} />
          ))}
          {gruposAtivos.map((grupo, indice) => (
            <section
              key={grupo.nome}
              aria-labelledby={`grupo-${indice}`}
              className="pt-5"
            >
              <h2
                id={`grupo-${indice}`}
                className="text-[0.9375rem] font-medium text-apagado"
              >
                {grupo.nome}
              </h2>
              <ul className="mt-2.5 divide-y divide-borda overflow-hidden rounded-xl border border-borda bg-painel">
                {grupo.itens.map((item) => (
                  <li key={item.titulo}>
                    <Item item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section
            id="orcamento"
            aria-labelledby="titulo-orcamento"
            className="pt-5"
          >
            <h2
              id="titulo-orcamento"
              className="mb-2.5 text-[0.9375rem] font-medium text-apagado"
            >
              Peça um orçamento
            </h2>
            <FormularioDeOrcamento />
          </section>
          <Conceito
            conceitos={conceitos.map(({ slug, titulo, texto, codigo }) => ({
              slug,
              titulo,
              texto,
              codigo,
            }))}
          />
        </main>

        <Rodape>
          <Compartilhar url={site.url} titulo={site.nome} />
        </Rodape>
      </div>
    </div>
  );
}
