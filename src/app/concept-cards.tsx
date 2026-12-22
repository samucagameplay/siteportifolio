"use client";

import { useState } from "react";

type Concept = {
  title: string;
  code: string;
  explanation: string;
};

const concepts: Concept[] = [
  {
    title: "O que é variável",
    code: "let caixa = 10;",
    explanation:
      "Uma variável é uma caixinha com nome. Você guarda algo dentro dela (o número 10) e depois pega de volta chamando pelo nome: caixa.",
  },
  {
    title: "O que é função",
    code: "somar(2, 3);",
    explanation:
      "Uma função é uma receita. Você entrega os ingredientes (2 e 3), ela segue o passo a passo e te devolve o resultado: 5.",
  },
  {
    title: "O que é loop",
    code: "for (i = 0;;)",
    explanation:
      "Um loop é repetir uma tarefa sem escrever tudo de novo. Tipo pular corda: 1, 2, 3... até chegar no número que você combinou.",
  },
  {
    title: "O que é API",
    code: 'fetch("/api")',
    explanation:
      "Uma API é o garçom do restaurante. Você faz o pedido, ele leva até a cozinha (o servidor) e volta com o prato (os dados).",
  },
];

function ConceptCard({ concept }: { concept: Concept }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="card-glow flex aspect-[5/9] max-h-[420px] w-full flex-col rounded-3xl p-5 sm:max-h-none">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ef6b5b]" />
          <span className="size-2.5 rounded-full bg-[#f4bf4f]" />
          <span className="size-2.5 rounded-full bg-[#61c454]" />
        </div>
        <span className="rounded-md bg-brand/10 px-2 py-1 font-mono text-[11px] font-bold text-brand">
          5 ANOS
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
        {open ? (
          <p className="text-[15px] leading-relaxed text-text">
            {concept.explanation}
          </p>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Ver explicação: ${concept.title}`}
              className="flex size-12 items-center justify-center rounded-full bg-brand text-bg transition-transform hover:scale-110"
            >
              <svg viewBox="0 0 10 12" className="ml-0.5 size-3.5 fill-current" aria-hidden="true">
                <path d="M0 0l10 6-10 6z" />
              </svg>
            </button>
            <code className="font-mono text-[13px] text-muted">{concept.code}</code>
          </>
        )}
      </div>

      <div className="flex items-end justify-between gap-3">
        <h3 className="text-lg font-bold">{concept.title}</h3>
        {open && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="shrink-0 font-mono text-xs font-bold text-brand hover:underline"
          >
            voltar
          </button>
        )}
      </div>
    </article>
  );
}

export function ConceptCards() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {concepts.map((concept) => (
        <ConceptCard key={concept.title} concept={concept} />
      ))}
    </div>
  );
}
