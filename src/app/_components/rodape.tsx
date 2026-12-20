import { site } from "@/data/site";

export function Rodape() {
  return (
    <footer className="bg-tinta text-white">
      <p className="conteudo border-t border-white/20 py-8">
        {site.nome}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
