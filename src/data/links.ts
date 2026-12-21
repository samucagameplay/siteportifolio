/**
 * Este é o único arquivo que você precisa editar para mudar os links.
 *
 * url:      vazia, o link aparece como "Em breve" e não é clicável
 * destaque: true mostra o link no bloco azul do topo (use em um só)
 * icone:    telegram, instagram, youtube, github, email, curso ou link
 * afiliado: true põe os UTMs e avisa o Google que o link é patrocinado
 * ativo:    false esconde o link sem apagar
 *
 * Cada grupo tem uma cor para o ícone, definida logo abaixo. Use cores claras.
 * A ordem aqui é a ordem na página, dentro de cada grupo.
 */
export const grupos = {
  Comunidade: "#9dbbff",
  Indicações: "#f6bd55",
  "Redes e contato": "#ff9a85",
} as const;

export interface LinkDoQuadro {
  titulo: string;
  descricao: string;
  url: string;
  grupo: keyof typeof grupos;
  destaque: boolean;
  icone:
    | "telegram"
    | "instagram"
    | "youtube"
    | "github"
    | "email"
    | "curso"
    | "link";
  afiliado: boolean;
  ativo: boolean;
}

export const links: LinkDoQuadro[] = [
  {
    titulo: "Canal no Telegram",
    descricao: "Códigos dos vídeos, exercícios e avisos de aula nova.",
    url: "https://t.me/samuelfelipedev",
    grupo: "Comunidade",
    destaque: true,
    icone: "telegram",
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
    icone: "curso",
    afiliado: true,
    ativo: true,
  },
  {
    titulo: "Instagram",
    descricao:
      "Um conceito de programação por vídeo, explicado de um jeito simples.",
    url: "https://www.instagram.com/samuelfelipe.dev/",
    grupo: "Redes e contato",
    destaque: false,
    icone: "instagram",
    afiliado: false,
    ativo: true,
  },
  {
    titulo: "YouTube",
    descricao: "Vídeos sobre programação.",
    url: "https://www.youtube.com/@samuelfelipedev",
    grupo: "Redes e contato",
    destaque: false,
    icone: "youtube",
    afiliado: false,
    ativo: true,
  },
  {
    titulo: "E-mail",
    descricao: "samuel.felipe.2045@gmail.com",
    url: "mailto:samuel.felipe.2045@gmail.com",
    grupo: "Redes e contato",
    destaque: false,
    icone: "email",
    afiliado: false,
    ativo: true,
  },
];
