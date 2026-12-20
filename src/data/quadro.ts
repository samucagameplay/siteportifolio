import { grupos, links, type LinkDoQuadro } from "./links";

export interface Linha extends LinkDoQuadro {
  numero: string;
  endereco: string;
  evento: string;
}

/** "Formação Claude Code" vira "formacao-claude-code". */
function apelido(texto: string) {
  const completo = texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  // Se for longo, corta em uma palavra inteira.
  return completo.length > 40
    ? completo.slice(0, 41).replace(/-[^-]*$/, "")
    : completo;
}

/** Marca os links de divulgação para você saber de onde veio a venda. */
function comUtm(link: LinkDoQuadro) {
  if (!link.url || !link.afiliado) return link.url;
  const url = new URL(link.url);
  const utm = {
    utm_source: "samuelfelipedev",
    utm_medium: "paginalinks",
    utm_campaign: apelido(link.titulo),
  };
  for (const [chave, valor] of Object.entries(utm)) {
    if (!url.searchParams.has(chave)) url.searchParams.set(chave, valor);
  }
  return url.toString();
}

const ativos = grupos.flatMap((grupo) =>
  links.filter((link) => link.ativo && link.grupo === grupo),
);

const linhas: Linha[] = ativos.map((link, indice) => ({
  ...link,
  numero: String(indice + 1).padStart(2, "0"),
  endereco: comUtm(link),
  // O Umami aceita até 50 caracteres no nome do evento.
  evento: `link-${apelido(link.titulo)}`,
}));

/** Só os grupos que têm algum link ativo. */
export const quadro = grupos
  .map((nome) => ({
    nome,
    linhas: linhas.filter((linha) => linha.grupo === nome),
  }))
  .filter((grupo) => grupo.linhas.length > 0);
