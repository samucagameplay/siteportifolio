import { FormularioDeOrcamento } from "../_components/orcamento";
import { DadosEstruturados, pessoa } from "../_components/dados-estruturados";
import { Pagina } from "../_components/pagina";
import { metadados } from "@/data/metadados";
import { site } from "@/data/site";

const titulo = "Orçamento de site, sistema web ou automação";
const descricao =
  "Peça um orçamento para criar um site, um sistema web ou uma automação. Conte o que você precisa e fale direto com Samuel Felipe no WhatsApp.";

export const metadata = metadados({
  titulo,
  descricao,
  caminho: "/orcamento",
});

const servicos = [
  {
    nome: "Criação de sites",
    texto:
      "Páginas para apresentar a empresa e facilitar o contato, pensadas primeiro para o celular.",
  },
  {
    nome: "Sistemas web",
    texto: "Agendamentos, cadastros e painéis que funcionam no navegador.",
  },
  {
    nome: "Automações e integrações",
    texto:
      "Tarefas repetitivas que passam a rodar sozinhas e sistemas que conversam entre si, como site e pagamento.",
  },
];

const dicas = [
  "Para que serve o projeto e quem vai usar.",
  "O que ele precisa ter no começo e o que pode ficar para depois.",
  "Se já existe um site, sistema ou identidade visual.",
  "Se há uma data para ficar pronto.",
];

export default function PaginaDeOrcamento() {
  return (
    <Pagina>
      <DadosEstruturados
        dados={[
          pessoa,
          ...servicos.map((servico) => ({
            "@type": "Service",
            name: servico.nome,
            description: servico.texto,
            url: `${site.url}/orcamento`,
            provider: { "@id": pessoa["@id"] },
          })),
        ]}
      />
      <h1 className="text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
        {titulo}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-apagado">
        Conte o que você precisa. A mensagem vai direto para o meu WhatsApp, e a
        conversa é comigo do começo ao fim.
      </p>
      <div className="mt-8">
        <FormularioDeOrcamento />
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">
        O que eu faço
      </h2>
      <dl className="mt-4 divide-y divide-borda border-y border-borda">
        {servicos.map((servico) => (
          <div key={servico.nome} className="py-5">
            <dt className="text-lg font-medium">{servico.nome}</dt>
            <dd className="mt-1 leading-relaxed text-apagado">
              {servico.texto}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">
        O que contar na mensagem
      </h2>
      <p className="mt-3 leading-relaxed text-apagado">
        O preço depende do tamanho do projeto. Com estas informações, o
        orçamento sai mais rápido e mais certo:
      </p>
      <ul className="mb-14 mt-3 list-disc space-y-2 pl-5 leading-relaxed text-apagado">
        {dicas.map((dica) => (
          <li key={dica}>{dica}</li>
        ))}
      </ul>
    </Pagina>
  );
}
