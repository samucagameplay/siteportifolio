"use client";

import type { FormEvent } from "react";
import { site } from "@/data/site";

const tipos = ["Site", "Sistema web", "Automação", "Outro"];

/** Monta a mensagem e abre o WhatsApp. Nada é guardado no site. */
export function FormularioDeOrcamento() {
  function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const mensagem = [
      "Olá, Samuel! Quero um orçamento.",
      `Tipo de projeto: ${dados.get("tipo")}`,
      `O que eu preciso: ${String(dados.get("text")).trim()}`,
    ].join("\n");
    window.location.href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
  }

  return (
    // Sem JavaScript, o formulário ainda abre o WhatsApp com o texto digitado.
    <form
      action={`https://wa.me/${site.whatsapp}`}
      method="get"
      onSubmit={aoEnviar}
      className="rounded-xl border border-borda bg-painel p-5"
    >
      <fieldset>
        <legend className="font-medium">O que você quer fazer?</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tipos.map((tipo, i) => (
            <label
              key={tipo}
              className="cursor-pointer rounded-lg border border-campo px-2 py-2.5 text-center text-[0.9375rem] hover:bg-realce has-checked:border-azul has-checked:bg-azul has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
            >
              <input
                type="radio"
                name="tipo"
                value={tipo}
                defaultChecked={i === 0}
                className="sr-only"
              />
              {tipo}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block">
        <span className="font-medium">Conte um pouco sobre o projeto</span>
        <textarea
          name="text"
          required
          rows={3}
          maxLength={1000}
          placeholder="Para que serve, quem vai usar e se tem prazo"
          className="mt-2 block w-full resize-y rounded-lg border border-campo bg-fundo px-3.5 py-3 leading-snug placeholder:text-apagado"
        />
      </label>
      <button
        type="submit"
        data-umami-event="pedir-orcamento"
        className="mt-4 w-full cursor-pointer rounded-lg bg-claro px-5 py-3.5 font-semibold text-fundo hover:bg-white"
      >
        Pedir orçamento no WhatsApp
      </button>
    </form>
  );
}
