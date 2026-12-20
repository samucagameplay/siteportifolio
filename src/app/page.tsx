import type { CSSProperties } from "react";
import { destaques, gruposAtivos } from "@/data/grupos";
import { site } from "@/data/site";
import { Compartilhar } from "./_components/compartilhar";
import { Item, ItemEmDestaque } from "./_components/item";

export default function Home() {
  return (
    <main className="min-h-dvh lg:grid lg:grid-cols-[46%_1fr]">
      <div className="flex flex-col justify-between gap-14 bg-azul px-5 pb-10 pt-10 text-white sm:px-10 lg:px-16 lg:py-16">
        <header>
          <h1 className="text-[clamp(3.25rem,7.2vw,7rem)] font-semibold leading-[0.92] tracking-[-0.045em] sm:max-lg:text-7xl">
            {site.nome}
          </h1>
          {site.frase && (
            <p className="mt-5 max-w-[26ch] text-xl leading-snug lg:text-2xl">
              {site.frase}
            </p>
          )}
        </header>
        {destaques.map((item) => (
          <ItemEmDestaque key={item.titulo} item={item} />
        ))}
      </div>

      <div className="flex flex-col justify-between">
        <div>
          {gruposAtivos.map((grupo) => {
            const id = `grupo-${grupo.nome.toLowerCase()}`;
            return (
              <section
                key={grupo.nome}
                aria-labelledby={id}
                style={{ "--cor": grupo.cor } as CSSProperties}
                className="border-b border-borda pb-3 pt-9 lg:pb-5 lg:pt-14"
              >
                <div className="px-5 sm:px-10 lg:px-16">
                  <h2 id={id} className="font-medium">
                    {grupo.nome}
                  </h2>
                  {grupo.itens.some((item) => item.afiliado) && (
                    <p className="mt-1 text-sm text-apagado">
                      Links de afiliado. Se você comprar por eles, eu ganho uma
                      comissão.
                    </p>
                  )}
                </div>
                <ul className="mt-2">
                  {grupo.itens.map((item) => (
                    <li key={item.titulo}>
                      <Item item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <footer className="px-5 py-8 sm:px-10 lg:px-16 lg:pb-16">
          <Compartilhar url={site.url} titulo={site.nome} />
        </footer>
      </div>
    </main>
  );
}
