import Image from "next/image";
import { site } from "@/data/site";
import personagem from "../../../public/personagem-recortado.png";

export function Abertura() {
  return (
    <section className="bg-amarelo">
      {/* 85vh no total, contando os 5rem do menu. */}
      <div className="conteudo grid gap-10 lg:min-h-[calc(85vh-5rem)] lg:grid-cols-[1.02fr_1fr] lg:gap-6">
      <div className="pt-8 lg:self-center lg:pb-16 lg:pt-4">
        <h1 className="text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-none tracking-[-0.035em]">
          Faço sites e sistemas para empresas.
        </h1>
        <p className="mt-6 text-xl font-medium md:text-2xl">
          Também ensino programação no Instagram.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 md:mt-10 md:gap-4">
          <a href={site.whatsapp} className="botao botao-tinta">
            Chamar no WhatsApp
          </a>
          <a href="#projetos" className="botao botao-contorno">
            Ver projetos
          </a>
        </div>
      </div>
      <Image
        src={personagem}
        alt="Desenho de Samuel Felipe, de óculos redondos, boné virado para trás e fones no pescoço."
        preload
        sizes="(min-width: 1024px) 640px, 90vw"
        className="mx-auto h-auto w-full max-w-md self-end lg:mr-0 lg:max-w-[40rem]"
      />
      </div>
    </section>
  );
}
