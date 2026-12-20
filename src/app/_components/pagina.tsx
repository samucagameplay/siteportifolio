import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import foto from "../../../public/foto.png";

export function Rodape({ children }: { children?: ReactNode }) {
  const link = "py-1 underline-offset-4 hover:text-claro hover:underline";
  return (
    <footer className="mt-6 text-sm text-apagado">
      {children}
      <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-borda pt-5">
        <p className="py-1">
          © {new Date().getFullYear()} Este site pertence a {site.nome}.
        </p>
        <nav aria-label="Rodapé" className="flex gap-5">
          <Link href="/conceitos" prefetch={false} className={link}>
            Conceitos
          </Link>
          <Link href="/orcamento" prefetch={false} className={link}>
            Orçamento
          </Link>
        </nav>
      </div>
    </footer>
  );
}

/** Moldura das páginas internas. */
export function Pagina({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[38rem] px-5 py-10">
      <header>
        <Link
          href="/"
          className="inline-flex items-center gap-3 font-medium underline-offset-4 hover:underline"
        >
          <Image src={foto} alt="" sizes="36px" className="size-9 rounded-lg" />
          {site.nome}
        </Link>
      </header>
      <main className="mt-10">{children}</main>
      <Rodape />
    </div>
  );
}
