import type { Metadata } from "next";
import { Abertura } from "./_components/abertura";
import { Aulas } from "./_components/aulas";
import { Contato } from "./_components/contato";
import { Projetos } from "./_components/projetos";
import { Rodape } from "./_components/rodape";
import { Servicos } from "./_components/servicos";
import { Topo } from "./_components/topo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Topo />
      <main id="principal" tabIndex={-1} className="outline-none">
        <Abertura />
        <Projetos />
        <Servicos />
        <Aulas />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}
