import Image from "next/image";
import { destaques, lista } from "@/data/grupos";
import { site } from "@/data/site";
import foto from "../../public/foto.png";
import { Compartilhar } from "./_components/compartilhar";
import { Item } from "./_components/item";

export default function Home() {
  return (
    <div className="flex min-h-dvh px-5 py-12">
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
          {lista.length > 0 && (
            <ul className="divide-y divide-borda overflow-hidden rounded-xl border border-borda bg-painel">
              {lista.map((item) => (
                <li key={item.titulo}>
                  <Item item={item} />
                </li>
              ))}
            </ul>
          )}
        </main>

        <footer className="mt-6">
          <Compartilhar url={site.url} titulo={site.nome} />
        </footer>
      </div>
    </div>
  );
}
