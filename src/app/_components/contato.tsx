import { site } from "@/data/site";

const links = [
  { texto: site.email, href: `mailto:${site.email}` },
  { texto: "LinkedIn", href: site.linkedin },
];

export function Contato() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="fundo-escuro bg-tinta text-white"
    >
      <div className="conteudo py-20 md:py-32">
        <h2
          id="titulo-contato"
          className="text-[clamp(3rem,10.5vw,8.75rem)] font-extrabold leading-[0.95] tracking-[-0.045em]"
        >
          Vamos conversar?
        </h2>
        <div className="mt-10 flex flex-col items-start gap-x-10 gap-y-5 md:mt-14 md:flex-row md:items-center">
          <a href={site.whatsapp} className="botao botao-amarelo">
            Chamar no WhatsApp
          </a>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-lg font-semibold underline decoration-2 underline-offset-6 hover:text-amarelo md:text-xl"
            >
              {link.texto}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
