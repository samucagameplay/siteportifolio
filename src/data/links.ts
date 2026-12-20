/**
 * Este é o único arquivo que você precisa editar para mudar os links.
 *
 * url:      vazia, a linha aparece como "em breve" e não é clicável
 * destaque: true deixa a linha grande e amarela (use em um link só)
 * afiliado: true mostra "indicação", o aviso de comissão e põe os UTMs
 * ativo:    false esconde o link sem apagar
 *
 * A ordem aqui é a ordem na página. A numeração é automática.
 */
export const grupos = ["Comunidade", "Indicações", "Redes"] as const;

export interface LinkDoQuadro {
  titulo: string;
  descricao: string;
  url: string;
  grupo: (typeof grupos)[number];
  destaque: boolean;
  afiliado: boolean;
  ativo: boolean;
}

export const links: LinkDoQuadro[] = [
  {
    titulo: "Grupo no Telegram",
    descricao: "O ponto de encontro da comunidade.",
    url: "",
    grupo: "Comunidade",
    destaque: true,
    afiliado: false,
    ativo: true,
  },
  {
    titulo: "Formação Claude Code, do Sujeito Programador",
    descricao:
      "Para quem já programa um pouco. A assinatura do Claude é paga à parte.",
    // Na Hotmart, o src não pode ter o caractere "_".
    url: "https://go.hotmart.com/Q109085416V?src=paginalinks",
    grupo: "Indicações",
    destaque: false,
    afiliado: true,
    ativo: true,
  },
  {
    titulo: "Instagram",
    descricao:
      "Um conceito de programação por vídeo, explicado de um jeito simples.",
    url: "https://www.instagram.com/samuelfelipe.dev/",
    grupo: "Redes",
    destaque: false,
    afiliado: false,
    ativo: true,
  },
];
