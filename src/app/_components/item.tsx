import type { Item as DadosDoItem } from "@/data/grupos";
import { Icone } from "./icone";

export function Item({ item }: { item: DadosDoItem }) {
  const { destaque } = item;
  const apoio = destaque ? "text-white" : "text-apagado";

  const conteudo = (
    <>
      <span style={destaque ? undefined : { color: item.cor }}>
        <Icone nome={item.icone} />
      </span>
      <span className="min-w-0 grow">
        <span
          className={`block leading-snug ${
            destaque ? "text-lg font-semibold" : "font-medium"
          }`}
        >
          {item.titulo}
        </span>
        <span className={`mt-0.5 block text-[0.9375rem] leading-snug ${apoio}`}>
          {item.descricao}
        </span>
        {item.afiliado && (
          <span className={`mt-2 block text-[0.8125rem] leading-snug ${apoio}`}>
            Indicação. Ganho uma comissão se você comprar por este link.
          </span>
        )}
      </span>
      {item.url ? (
        <Icone
          nome="seta"
          className={`${apoio} motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5`}
        />
      ) : (
        <span className={`shrink-0 text-[0.9375rem] ${apoio}`}>Em breve</span>
      )}
    </>
  );

  const forma = `flex gap-4 px-5 ${
    destaque ? "items-center rounded-xl bg-azul py-5 text-white" : "py-[1.125rem]"
  }`;

  if (!item.url) return <div className={forma}>{conteudo}</div>;

  return (
    <a
      href={item.endereco}
      rel={item.afiliado ? "sponsored" : undefined}
      data-umami-event={item.evento}
      className={`group ${forma} ${
        destaque
          ? "hover:bg-azul-escuro"
          : "hover:bg-realce focus-visible:-outline-offset-2"
      }`}
    >
      {conteudo}
    </a>
  );
}
