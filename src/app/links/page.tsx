import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/data/site";
import personagem from "../../../public/personagem-recortado.png";
import { curso, links } from "./links";

export const metadata: Metadata = {
  title: "Links de Samuel Felipe",
  description: "Instagram, projetos, WhatsApp e um curso de Claude Code.",
  alternates: { canonical: "/links" },
};

export default function PaginaLinks() {
  return (
    <div className="min-h-dvh bg-amarelo">
      <main className="mx-auto max-w-md px-5 pb-14 pt-8">
        <Image
          src={personagem}
          alt="Desenho de Samuel Felipe, de óculos redondos, boné virado para trás e fones no pescoço."
          preload
          sizes="240px"
          className="mx-auto h-auto w-60"
        />
        <div className="border-t-2 border-tinta pt-6">
          <h1 className="text-4xl font-extrabold tracking-tight">
            {site.nome}
          </h1>
          <p className="mt-2 text-lg font-medium leading-snug">
            Faço sites e sistemas. Ensino programação no Instagram.
          </p>
        </div>

        <ul className="mt-7 grid gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="botao botao-branco w-full">
                {link.texto}
              </a>
            </li>
          ))}
        </ul>

        <section aria-labelledby="titulo-curso" className="mt-10">
          <h2 id="titulo-curso" className="text-2xl font-extrabold">
            Curso
          </h2>
          <p className="mt-2 font-medium">{curso.aviso}</p>
          <a
            href={curso.href}
            rel="sponsored"
            className="botao botao-branco mt-4 w-full"
          >
            {curso.texto}
          </a>
          <p className="mt-3 leading-relaxed">{curso.descricao}</p>
        </section>
      </main>
    </div>
  );
}
