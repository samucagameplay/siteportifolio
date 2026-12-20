import Link from "next/link";
import { conceitos } from "@/data/conceitos";
import { metadados } from "@/data/metadados";
import { Pagina } from "../_components/pagina";

const titulo = "Conceitos de JavaScript explicados de um jeito simples";
const descricao =
  "Explicações curtas de JavaScript com exemplos de código: const, ===, map, optional chaining, nullish coalescing e mais.";

export const metadata = metadados({
  titulo: "Conceitos de JavaScript com exemplos simples",
  descricao,
  caminho: "/conceitos",
});

export default function PaginaDeConceitos() {
  return (
    <Pagina>
      <h1 className="text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
        {titulo}
      </h1>
      <ul className="mb-14 mt-8 divide-y divide-borda border-y border-borda">
        {conceitos.map((conceito) => (
          <li key={conceito.slug} className="py-5">
            <h2 className="text-lg font-medium">
              <Link
                href={`/conceitos/${conceito.slug}`}
                className="text-link underline-offset-4 hover:underline"
              >
                {conceito.titulo}
              </Link>
            </h2>
            <p className="mt-1 leading-relaxed text-apagado">{conceito.texto}</p>
          </li>
        ))}
      </ul>
    </Pagina>
  );
}
