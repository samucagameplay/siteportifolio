"use client";

import { useState, useSyncExternalStore } from "react";

const semAssinatura = () => () => {};

async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Alguns navegadores dentro de aplicativos bloqueiam a API acima.
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    const copiou = document.execCommand("copy");
    campo.remove();
    return copiou;
  }
}

export function Compartilhar({ url, titulo }: { url: string; titulo: string }) {
  const [aviso, setAviso] = useState("");
  const podeCompartilhar = useSyncExternalStore(
    semAssinatura,
    () => typeof navigator.share === "function",
    () => false,
  );

  async function aoCopiar() {
    setAviso((await copiar(url)) ? "Link copiado" : `Copie este link: ${url}`);
  }

  async function aoCompartilhar() {
    try {
      await navigator.share({ title: titulo, url });
    } catch {
      // A pessoa fechou a janela de compartilhar.
    }
  }

  const botao =
    "cursor-pointer rounded border border-borda px-3 py-2 text-sm hover:border-apagado hover:bg-realce";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={aoCopiar}
        data-umami-event="copiar-link"
        className={botao}
      >
        Copiar link
      </button>
      {podeCompartilhar && (
        <button
          type="button"
          onClick={aoCompartilhar}
          data-umami-event="compartilhar"
          className={botao}
        >
          Compartilhar
        </button>
      )}
      <p role="status" className="text-sm text-apagado">{aviso}</p>
    </div>
  );
}
