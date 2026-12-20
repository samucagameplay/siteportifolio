"use client";

import { useState } from "react";
import { conceitos } from "@/data/conceitos";

export function Conceito() {
  const [indice, setIndice] = useState(0);

  return (
    <section aria-labelledby="titulo-conceito" className="pt-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="titulo-conceito"
          className="text-[0.9375rem] font-medium text-apagado"
        >
          Conceito rápido
        </h2>
        <button
          type="button"
          onClick={() => setIndice((indice + 1) % conceitos.length)}
          data-umami-event="outro-conceito"
          className="cursor-pointer py-1 text-[0.9375rem] font-medium text-[#9dbbff] underline-offset-4 hover:underline"
        >
          Ver outro
        </button>
      </div>
      {/* Todos ocupam o mesmo espaço, para a página não pular na troca. */}
      <div
        aria-live="polite"
        className="mt-2 grid overflow-hidden rounded-xl border border-borda bg-painel"
      >
        {conceitos.map((conceito, i) => (
          <div
            key={conceito.titulo}
            className={`col-start-1 row-start-1 flex min-w-0 flex-col justify-between ${
              i === indice ? "" : "invisible"
            }`}
          >
            <div className="px-5 py-[1.125rem]">
              <h3 className="font-medium leading-snug">{conceito.titulo}</h3>
              <p className="mt-1 text-[0.9375rem] leading-snug text-apagado">
                {conceito.texto}
              </p>
            </div>
            <pre className="min-h-[6.6rem] overflow-x-auto border-t border-borda bg-fundo px-5 py-4 font-mono text-[0.8125rem] leading-relaxed sm:text-sm">
              <code>
                {conceito.codigo.split("\n").map((linha) => {
                  const [codigo, comentario] = linha.split("//");
                  return (
                    <span key={linha} className="block">
                      {codigo}
                      {comentario && (
                        <span className="text-[#f6bd55]">{`//${comentario}`}</span>
                      )}
                    </span>
                  );
                })}
              </code>
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}
