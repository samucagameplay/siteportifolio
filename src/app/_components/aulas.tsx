import Image from "next/image";
import { listarAulas } from "@/data/aulas";
import { site } from "@/data/site";

export function Aulas() {
  const aulas = listarAulas();

  return (
    <section
      id="aulas"
      aria-labelledby="titulo-aulas"
      className="fundo-escuro bg-azul text-white"
    >
      <div className="conteudo py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2
            id="titulo-aulas"
            className="text-[clamp(4rem,12vw,10rem)] font-extrabold leading-[0.9] tracking-[-0.045em]"
          >
            Aulas
          </h2>
          <div>
            <p className="max-w-lg text-2xl font-medium leading-snug md:text-3xl">
              Um conceito de programação por vídeo, explicado de um jeito
              simples.
            </p>
            <a href={site.instagram} className="botao botao-amarelo mt-8">
              Ver aulas no Instagram
            </a>
          </div>
        </div>
        {aulas.length > 0 && (
          <ul className="mt-14 grid grid-cols-2 gap-4 md:mt-20 md:grid-cols-3 md:gap-8">
            {aulas.map((aula) => (
              <li key={aula.imagem}>
                <a href={aula.href} className="group block">
                  <Image
                    src={aula.imagem}
                    alt={aula.titulo}
                    width={800}
                    height={1000}
                    sizes="(min-width: 768px) 380px, 45vw"
                    className="aspect-[4/5] w-full rounded-[10px] object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-1"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
