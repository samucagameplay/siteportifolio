import type { StaticImageData } from "next/image";
import eletrotel from "../../public/projetos/eletrotel.png";
import fakestore from "../../public/projetos/fakestore.png";
import odontopro from "../../public/projetos/odontopro.png";

export interface Projeto {
  nome: string;
  texto: string;
  imagem: StaticImageData;
  alt: string;
  /** Endereço do projeto ou do GitHub. Sem link, nada aparece na página. */
  link?: { href: string; texto: string };
}

export const projetos: Record<"eletrotel" | "odontopro" | "fakestore", Projeto> = {
  eletrotel: {
    nome: "Eletrotel",
    texto:
      "Site de uma empresa de materiais elétricos e serviços de eletricista.",
    imagem: eletrotel,
    alt: "Página inicial do site da Eletrotel, com fundo azul e um eletricista de capacete branco segurando cabos.",
  },
  odontopro: {
    nome: "OdontoPró",
    texto:
      "Agendamento para clínicas odontológicas, com pagamentos e assinaturas via Stripe. Feito com Next.js e TypeScript.",
    imagem: odontopro,
    alt: "Painel do OdontoPró na tela de serviços, com menu lateral e uma lista de procedimentos com preços.",
  },
  fakestore: {
    nome: "FakeStore",
    texto:
      "Projeto de estudo. Uma loja que busca os produtos em uma API pública. Feito com Next.js e TypeScript.",
    imagem: fakestore,
    alt: "Lista de produtos da FakeStore, com foto, descrição, preço e botão de adicionar ao carrinho.",
  },
};
