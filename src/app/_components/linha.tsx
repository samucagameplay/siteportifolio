import type { Linha as DadosDaLinha } from "@/data/quadro";

const grade =
  "grid grid-cols-[2.25rem_1fr] gap-x-3 px-5 md:px-10 lg:grid-cols-[5rem_minmax(0,1.15fr)_minmax(0,1fr)_8rem] lg:items-center lg:gap-x-8 lg:px-16";

function situacao(linha: DadosDaLinha) {
  if (!linha.url) return "em breve";
  return linha.afiliado ? "indicação" : "aberto";
}

export function Linha({ linha }: { linha: DadosDaLinha }) {
  const { destaque } = linha;

  const conteudo = (
    <>
      <span
        className={`font-semibold tabular-nums ${
          destaque ? "text-2xl lg:text-5xl" : "text-xl lg:text-3xl"
        }`}
      >
        {linha.numero}
      </span>
      <span
        className={`font-extrabold leading-[1.08] tracking-tight ${
          destaque ? "text-4xl lg:text-6xl" : "text-2xl lg:text-4xl"
        }`}
      >
        {linha.titulo}
      </span>
      <span
        className={`col-start-2 mt-2 leading-snug lg:col-start-auto lg:mt-0 ${
          destaque ? "text-lg lg:text-2xl" : "text-base lg:text-xl"
        }`}
      >
        {linha.descricao}
      </span>
      <span className="col-start-2 mt-3 font-bold lg:col-start-auto lg:mt-0 lg:text-right lg:text-xl">
        {situacao(linha)}
      </span>
    </>
  );

  const altura = destaque ? "py-8 lg:py-14" : "py-6 lg:py-8";
  const cor = destaque ? "bg-amarelo text-noite" : "";

  if (!linha.url) {
    return <div className={`${grade} ${altura} ${cor}`}>{conteudo}</div>;
  }

  return (
    <a
      href={linha.endereco}
      rel={linha.afiliado ? "sponsored" : undefined}
      data-umami-event={linha.evento}
      className={`${grade} ${altura} ${cor} linha-do-quadro`}
    >
      {conteudo}
    </a>
  );
}
