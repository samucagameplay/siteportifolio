import Link from "next/link";
import { site } from "@/data/site";

const itens = [
  { href: "#projetos", texto: "Projetos" },
  { href: "#aulas", texto: "Aulas" },
  { href: "#contato", texto: "Contato" },
];

export function Topo() {
  return (
    <header className="bg-amarelo">
      <div className="conteudo flex h-20 items-center justify-between gap-3">
      <a
        href="#principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:p-3"
      >
        Pular para o conteúdo
      </a>
      <Link href="/" className="py-2 font-extrabold md:text-xl">
        {site.nome}
      </Link>
      <nav aria-label="Principal">
        <ul className="flex gap-4 text-[0.95rem] font-semibold md:gap-9 md:text-lg">
          {itens.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-block py-2 decoration-2 underline-offset-6 hover:underline"
              >
                {item.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      </div>
    </header>
  );
}
