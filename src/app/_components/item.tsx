import type { Item as DadosDoItem } from "@/data/grupos";

function atributos(item: DadosDoItem) {
  return {
    href: item.endereco,
    rel: item.afiliado ? "sponsored" : undefined,
    "data-umami-event": item.evento,
  };
}

/** O link principal, dentro do bloco azul. */
export function ItemEmDestaque({ item }: { item: DadosDoItem }) {
  return (
    <section>
      <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
        {item.titulo}
      </h2>
      <p className="mt-2 text-lg lg:text-xl">{item.descricao}</p>
      {item.url ? (
        <a
          {...atributos(item)}
          className="mt-6 inline-block rounded bg-white px-7 py-4 text-lg font-semibold text-azul hover:bg-fundo hover:text-white max-sm:w-full max-sm:text-center"
        >
          {item.botao ?? "Abrir"}
        </a>
      ) : (
        <p className="mt-6 text-lg font-semibold">Em breve</p>
      )}
    </section>
  );
}

export function Item({ item }: { item: DadosDoItem }) {
  const conteudo = (
    <>
      <h3 className="item-titulo text-2xl font-semibold leading-tight tracking-tight lg:text-[2rem]">
        {item.titulo}
      </h3>
      <p className="mt-2 max-w-xl lg:text-lg">{item.descricao}</p>
      <p className="mt-3 font-mono text-sm text-apagado">
        {item.url ? item.dominio : "Em breve"}
        {item.afiliado && ", indicação"}
      </p>
    </>
  );
  const espaco = "block px-5 py-6 sm:px-10 lg:px-16 lg:py-8";

  return item.url ? (
    <a
      {...atributos(item)}
      className={`item-link ${espaco} focus-visible:-outline-offset-4`}
    >
      {conteudo}
    </a>
  ) : (
    <div className={espaco}>{conteudo}</div>
  );
}
