import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "./site";

/**
 * Capas dos vídeos, em pé (formato 4:5).
 * Coloque as imagens em public/aulas com estes nomes e elas aparecem na página.
 * Troque o href pelo endereço de cada vídeo e o titulo pelo assunto da aula.
 */
const capas = [
  { imagem: "/aulas/aula-1.jpg", titulo: "Aula 1", href: site.instagram },
  { imagem: "/aulas/aula-2.jpg", titulo: "Aula 2", href: site.instagram },
  { imagem: "/aulas/aula-3.jpg", titulo: "Aula 3", href: site.instagram },
];

export function listarAulas() {
  return capas.filter((capa) =>
    existsSync(path.join(process.cwd(), "public", capa.imagem)),
  );
}
