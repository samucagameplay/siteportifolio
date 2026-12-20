import type { Item as DadosDoItem } from "@/data/grupos";

function atributos(item: DadosDoItem) {
  return {
    href: item.endereco,
    rel: item.afiliado ? "sponsored" : undefined,
    "data-umami-event": item.evento,
  };
}

/** O link principal, em um quadro com botão. */
export function ItemEmDestaque({ item }: { item: DadosDoItem }) {
  return (
    <div className="rounded-md border border-borda bg-realce p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 lg:p-8">
      <div>
        <h3 className="text-2xl font-semibold tracking-tight lg:text-[1.75rem]">
          {item.titulo}
        </h3>
        <p className="mt-1.5 text-apagado">{item.descricao}</p>
      </div>
      {item.url ? (
        <a
          {...atributos(item)}
          className="mt-6 block shrink-0 rounded bg-claro px-5 py-3 text-center font-semibold text-lateral hover:bg-white sm:mt-0"
        >
          {item.botao ?? "Abrir"}
        </a>
      ) : (
        <p className="mt-5 shrink-0 text-apagado sm:mt-0">Em breve</p>
      )}
    </div>
  );
}

export function Item({ item }: { item: DadosDoItem }) {
  const conteudo = (
    <>
      <div className="min-w-0">
        <h3 className="text-lg font-medium underline-offset-4 group-hover:underline">
          {item.titulo}
        </h3>
        <p className="mt-1 max-w-xl text-apagado">{item.descricao}</p>
      </div>
      <p className="mt-2 shrink-0 font-mono text-sm text-apagado sm:mt-1 sm:text-right">
        {item.url ? item.dominio : "Em breve"}
        {item.afiliado && (
          <span className="ml-3 text-claro sm:ml-0 sm:mt-1 sm:block">
            indicação
          </span>
        )}
      </p>
    </>
  );
  const grade =
    "-mx-3 block rounded px-3 py-5 sm:flex sm:items-start sm:justify-between sm:gap-8";

  return item.url ? (
    <a {...atributos(item)} className={`group ${grade} hover:bg-realce`}>
      {conteudo}
    </a>
  ) : (
    <div className={grade}>{conteudo}</div>
  );
}
