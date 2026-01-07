import Link from "next/link";
import { MdOutlineEmail } from "react-icons/md";
import { ArrowBigRight } from "lucide-react";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";

export function Contato() {
  return (
    <section id="contato" className="px-4 py-10 max-w-6xl mx-auto">
      {/* Badge */}
      <h1
        className="
        text-emerald-400 
        border border-emerald-500 
        rounded-3xl 
        px-4 py-2 
        mb-10 
        flex justify-center 
        max-w-fit 
        mx-auto
      "
      >
        CONTATO
      </h1>

      {/* Container flex */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start lg:items-center">
        {/* TEXTO */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-white text-2xl mb-2">VAMOS CONVERSAR?</h1>
          <p className="text-zinc-500 mb-2">
            Aberto para projetos freelance, colaborações e oportunidades de
            trabalho full-time.
          </p>
        </div>

        {/* LINKS */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Email */}
          <Link
            href="mailto:samuel.felipe.2045@gmail.com"
            className="
              flex items-center gap-4 p-4 border border-white/20 rounded-2xl 
              hover:border-emerald-500/50 hover:bg-zinc-900 transition-all
            "
          >
            <div className="text-white text-3xl bg-zinc-800 w-12 h-12 flex items-center justify-center rounded-lg group-hover:text-emerald-400">
              <MdOutlineEmail />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white text-sm opacity-70">Email</span>
              <span className="text-white font-medium">
                samuel.felipe.2045@gmail.com
              </span>
            </div>
            <ArrowBigRight className="ml-auto text-white opacity-60 group-hover:opacity-100 transition-all" />
          </Link>

          {/* Celular */}
          <Link
            href="https://wa.me/5514997845687?text=Olá!%20Vi%20seu%20portfólio%20e%20gostaria%20de%20conversar."
            target="_blank"
            className="
              flex items-center gap-4 p-4 border border-white/20 rounded-2xl 
              hover:border-emerald-500/50 hover:bg-zinc-900 transition-all
            "
          >
            <div className="text-white text-3xl bg-zinc-800 w-12 h-12 flex items-center justify-center rounded-lg group-hover:text-emerald-400">
              <IoPhonePortraitOutline />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white text-sm opacity-70">Celular</span>
              <span className="text-white font-medium">(14) 99784-5687</span>
            </div>
            <ArrowBigRight className="ml-auto text-white opacity-60 group-hover:opacity-100 transition-all" />
          </Link>

          {/* Linkedin */}
          <Link
            href="https://www.linkedin.com/in/samuel-felipe-09402b380"
            target="_blank"
            className="
              flex items-center gap-4 p-4 border border-white/20 rounded-2xl 
              hover:border-emerald-500/50 hover:bg-zinc-900 transition-all
            "
          >
            <div className="text-white text-3xl bg-zinc-800 w-12 h-12 flex items-center justify-center rounded-lg group-hover:text-emerald-400">
              <FaLinkedin />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white text-sm opacity-70">Linkedin</span>
              <span className="text-white font-medium">Samuel Felipe</span>
            </div>
            <ArrowBigRight className="ml-auto text-white opacity-60 group-hover:opacity-100 transition-all" />
          </Link>
        </div>
      </div>
    </section>
  );
}
