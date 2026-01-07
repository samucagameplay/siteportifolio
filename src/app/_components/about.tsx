"use client";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export function About() {
  return (
    <motion.section
      id="home"
      className="px-4 min-h-[80vh] flex flex-col items-center justify-center text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1.5 } }}
      viewport={{ once: true }}
    >
     
      <h1
        className="
        text-emerald-400 
        border border-emerald-500 
        rounded-3xl 
        px-4 py-2 
        mb-6
        max-w-fit
      "
      >
        DISPONÍVEL PARA PROJETOS
      </h1>

      
      <h1 className="text-white text-5xl lg:text-6xl font-bold mb-4">
        SAMUEL FELIPE
      </h1>

      <h2 className="text-zinc-300 text-xl mb-6">FULL STACK DEVELOPER</h2>

    
      <p className="text-zinc-400 max-w-2xl leading-relaxed mb-10">
        Sou desenvolvedor web e crio soluções sob medida, transformando qualquer
        ideia em um projeto funcional e eficiente.
      </p>

     
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="#projeto"
          className="text-white border px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-white/5 transition"
        >
          Ver Projetos
          <ArrowRight />
        </Link>

        <Link
          href="#contato"
          className="text-white border border-emerald-400 bg-emerald-500 hover:bg-emerald-600 px-6 py-4 rounded-2xl flex items-center gap-2 transition"
        >
          Entrar em Contato
          <Phone />
        </Link>
      </div>
    </motion.section>
  );
}
