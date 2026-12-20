import { grupos, links, type LinkDoQuadro } from "./links";

export interface Item extends LinkDoQuadro {
  endereco: string;
  dominio: string;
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

const itens: Item[] = links
  .filter((link) => link.ativo)
  .map((link) => ({
    ...link,
    endereco: comUtm(link),
    dominio: link.url ? new URL(link.url).hostname.replace(/^www\./, "") : "",
    // O Umami aceita até 50 caracteres no nome do evento.
    evento: `link-${apelido(link.titulo)}`,
  }));

export const destaques = itens.filter((item) => item.destaque);

/** Só os grupos que têm algum link ativo fora do destaque. */
export const gruposAtivos = Object.entries(grupos)
  .map(([nome, cor]) => ({
    nome,
    cor,
    itens: itens.filter((item) => item.grupo === nome && !item.destaque),
  }))
  .filter((grupo) => grupo.itens.length > 0);
