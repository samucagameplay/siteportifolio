import { gruposAtivos } from "@/data/grupos";
import { site } from "@/data/site";
import { Compartilhar } from "./_components/compartilhar";
import { Item, ItemEmDestaque } from "./_components/item";

export default function Home() {
  return (
    // No computador: quem eu sou à esquerda, os links à direita.
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(22rem,30%)_1fr] lg:grid-rows-[auto_1fr]">
      <header className="bg-lateral px-5 pb-8 pt-10 sm:px-10 lg:border-r lg:border-borda lg:px-12 lg:pt-20">
        <h1 className="text-[2.5rem] font-semibold leading-none tracking-[-0.03em] lg:text-5xl">
          {site.nome}
        </h1>
        {site.frase && (
          <p className="mt-4 max-w-[30ch] text-lg leading-snug text-apagado">
            {site.frase}
          </p>
        )}
      </header>

      <main className="border-t border-borda px-5 py-10 sm:px-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-t-0 lg:px-20 lg:py-20">
        <div className="max-w-4xl space-y-12 lg:space-y-14">
          {gruposAtivos.map((grupo) => {
            const id = `grupo-${grupo.nome.toLowerCase()}`;
            const destaques = grupo.itens.filter((item) => item.destaque);
            const outros = grupo.itens.filter((item) => !item.destaque);
            return (
              <section key={grupo.nome} aria-labelledby={id}>
                <h2 id={id} className="font-medium text-apagado">
                  {grupo.nome}
                </h2>
                {grupo.itens.some((item) => item.afiliado) && (
                  <p className="mt-1 text-sm text-apagado">
                    Links de afiliado. Se você comprar por eles, eu ganho uma
                    comissão.
                  </p>
                )}
                {destaques.map((item) => (
                  <div key={item.titulo} className="mt-4">
                    <ItemEmDestaque item={item} />
                  </div>
                ))}
                {outros.length > 0 && (
                  <ul className="mt-4 divide-y divide-borda border-y border-borda">
                    {outros.map((item) => (
                      <li key={item.titulo}>
                        <Item item={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </main>

      <footer className="flex flex-col justify-between gap-10 border-t border-borda bg-lateral px-5 py-8 sm:px-10 lg:col-start-1 lg:row-start-2 lg:border-r lg:border-t-0 lg:px-12 lg:pb-12 lg:pt-6">
        <div>
          <h2 className="font-medium">Trabalho com</h2>
          <ul className="mt-3 grid max-w-sm grid-cols-2 gap-x-6 gap-y-1.5 font-mono text-sm text-apagado">
            {site.tecnologias.map((tecnologia) => (
              <li key={tecnologia}>{tecnologia}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-5">
          <Compartilhar url={site.url} titulo={site.nome} />
          <p className="text-sm text-apagado">
            {site.nome}, {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
