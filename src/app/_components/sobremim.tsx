"use client";

import { motion } from "motion/react";
import { IoPhonePortraitOutline, IoSettingsOutline } from "react-icons/io5";
import { ArrowBigDown, ScreenShare } from "lucide-react";
import { TbApi } from "react-icons/tb";

export function Sobre() {
  return (
    <motion.section
      id="sobre"
      className="px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1.5 } }}
      viewport={{ once: true }}
    >
      {/* Seta */}
      <h1 className="flex items-center justify-center text-white p-5 mt-14 mb-14">
        <ArrowBigDown />
      </h1>

      {/* Badge */}
      <h1 className="
  text-emerald-400 
  border border-emerald-500 
  rounded-3xl 
  p-2 
  mt-5 mb-5 
  flex justify-center
  md:mx-auto md:max-w-fit
">
  SOBRE MIM
</h1>


      {/* Container principal */}
      <div className="flex flex-col lg:flex-row gap-12 lg:items-start mt-8 max-w-6xl mx-auto">
        {/* TEXTO */}
        <div className="flex-1">
          <h1 className="text-white text-3xl lg:text-4xl font-semibold p-2 max-w-md">
            DESENVOLVEDOR APAIXONADO POR CRIAR SOLUÇÕES
          </h1>

          <h2 className="text-zinc-500 p-2 max-w-md leading-relaxed">
            Minha abordagem é centrada no usuário, focando em performance,
            acessibilidade e experiência. Trabalho com as tecnologias mais
            modernas do mercado, sempre buscando as melhores práticas e padrões
            de código.
          </h2>

          <h2 className="text-zinc-500 p-2 max-w-md leading-relaxed">
            Atualmente, ajudo empresas e startups a transformarem suas ideias em
            produtos digitais de sucesso, desde o conceito inicial até o deploy
            em produção.
          </h2>
        </div>

        {/* CARD */}
        <div className="flex-1">
          <div className="rounded-2xl bg-zinc-950 hover:border border-emerald-500 duration-150 p-5">
            <h2 className="text-white text-2xl mb-4">Problemas que resolvo</h2>

            {/* Item */}
            <div className="flex items-center mt-5 gap-3">
              <span className="text-emerald-500 p-2 rounded bg-zinc-900">
                <ScreenShare />
              </span>
              <p className="text-white">
                Desenvolvimento de aplicações web escaláveis
              </p>
            </div>

            <div className="flex items-center mt-5 gap-3">
              <span className="text-emerald-500 p-2 rounded bg-zinc-900 text-xl">
                <IoPhonePortraitOutline />
              </span>
              <p className="text-white">
                Interfaces responsivas e mobile-first
              </p>
            </div>

            <div className="flex items-center mt-5 gap-3">
              <span className="text-emerald-500 p-2 rounded bg-zinc-900 text-xl">
                <TbApi />
              </span>
              <p className="text-white">
                Integração com APIs e serviços externos
              </p>
            </div>

            <div className="flex items-center mt-5 gap-3">
              <span className="text-emerald-500 p-2 rounded bg-zinc-900 text-xl">
                <IoSettingsOutline />
              </span>
              <p className="text-white">
                Automação de processos e otimização de fluxos
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
