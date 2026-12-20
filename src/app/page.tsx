import Image from "next/image";
import { quadro } from "@/data/quadro";
import { site } from "@/data/site";
import personagem from "../../public/personagem-recortado.png";
import { Compartilhar } from "./_components/compartilhar";
import { Linha } from "./_components/linha";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="grow">
        {/* O personagem fica apoiado na borda de cima do quadro. */}
        <header className="flex items-end justify-between gap-4 px-5 pt-8 md:px-10 lg:px-16 lg:pt-10">
          <div className="pb-7 lg:pb-12">
            <h1 className="text-[clamp(2.9rem,11vw,9.5rem)] font-black leading-[0.88] tracking-[-0.045em]">
              {site.nome}
            </h1>
            {site.frase && (
              <p className="mt-4 max-w-xl text-lg leading-snug lg:text-2xl">
                {site.frase}
              </p>
            )}
          </div>
          <Image
            src={personagem}
            alt="Desenho de Samuel Felipe, de óculos redondos, boné virado para trás e fones no pescoço."
            preload
            sizes="(min-width: 1024px) 320px, 38vw"
            className="h-auto w-[38%] max-w-80 shrink-0"
          />
        </header>

        {quadro.map((grupo) => {
          const id = `grupo-${grupo.nome.toLowerCase()}`;
          return (
            <section key={grupo.nome} aria-labelledby={id}>
              <div className="flex flex-col gap-x-8 gap-y-1 bg-faixa px-5 py-3 md:px-10 lg:flex-row lg:justify-between lg:px-16">
                <h2 id={id} className="text-lg font-bold">
                  {grupo.nome}
                </h2>
                {grupo.linhas.some((linha) => linha.afiliado) && (
                  <p className="lg:text-right">
                    Links de afiliado: se você comprar por eles, eu ganho uma
                    comissão.
                  </p>
                )}
              </div>
              <ul className="divide-y divide-divisa">
                {grupo.linhas.map((linha) => (
                  <li key={linha.numero}>
                    <Linha linha={linha} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>

      <footer className="flex flex-col gap-x-8 gap-y-2 border-t border-divisa px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <Compartilhar url={site.url} titulo={site.nome} />
        <p>
          {site.nome}, {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
