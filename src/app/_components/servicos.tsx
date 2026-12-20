import { servicos } from "@/data/servicos";

export function Servicos() {
  return (
    <section
      aria-labelledby="titulo-servicos"
      className="conteudo pb-20 md:pb-32"
    >
      <h2 id="titulo-servicos" className="titulo">
        O que eu faço
      </h2>
      <div className="mt-10 grid gap-x-20 gap-y-9 md:mt-12 md:grid-cols-2 md:gap-y-12">
        {servicos.map((servico) => (
          <div key={servico.nome}>
            <h3 className="text-2xl font-extrabold tracking-tight">
              {servico.nome}
            </h3>
            <p className="mt-2 max-w-md text-lg leading-relaxed">
              {servico.texto}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-12 max-w-2xl text-lg leading-relaxed md:mt-16">
        Trabalho com React Native, Node.js, TypeScript, Next.js, NestJS,
        Tailwind, Prisma e MongoDB.
      </p>
    </section>
  );
}
