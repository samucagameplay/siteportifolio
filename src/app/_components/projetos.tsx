import Image from "next/image";
import { projetos, type Projeto } from "@/data/projetos";

function Print({ projeto, sizes }: { projeto: Projeto; sizes: string }) {
  return (
    <Image
      src={projeto.imagem}
      alt={projeto.alt}
      sizes={sizes}
      className="h-auto w-full max-w-[720px] rounded-[10px] border border-tinta/20 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-1"
    />
  );
}

function Texto({ projeto, grande }: { projeto: Projeto; grande?: boolean }) {
  return (
    <div>
      <h3
        className={`font-extrabold leading-tight tracking-tight ${
          grande ? "text-4xl lg:text-5xl" : "text-3xl"
        }`}
      >
        {projeto.nome}
      </h3>
      <p className={`mt-3 leading-relaxed ${grande ? "text-xl" : "text-lg"}`}>
        {projeto.texto}
      </p>
      {projeto.link && (
        <a
          href={projeto.link.href}
          className="mt-3 inline-block py-2 font-bold underline decoration-2 underline-offset-4 hover:no-underline"
        >
          {projeto.link.texto}
        </a>
      )}
    </div>
  );
}

export function Projetos() {
  const { eletrotel, odontopro, fakestore } = projetos;

  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="conteudo py-20 md:py-28"
    >
      <h2 id="titulo-projetos" className="titulo">
        Projetos
      </h2>

      <div className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-2 lg:gap-8">
        <article className="group flex flex-col-reverse gap-8 rounded-2xl bg-azul-claro p-6 sm:p-10 lg:col-span-2 lg:grid lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-10">
          <Texto projeto={eletrotel} grande />
          <Print projeto={eletrotel} sizes="(min-width: 1024px) 660px, 90vw" />
        </article>

        {[
          { projeto: odontopro, cor: "bg-amarelo" },
          { projeto: fakestore, cor: "bg-cinza-claro" },
        ].map(({ projeto, cor }) => (
          <article
            key={projeto.nome}
            className={`group flex flex-col gap-8 rounded-2xl p-6 sm:p-10 ${cor}`}
          >
            <Print projeto={projeto} sizes="(min-width: 1024px) 510px, 90vw" />
            <Texto projeto={projeto} />
          </article>
        ))}
      </div>
    </section>
  );
}
