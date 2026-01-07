import { TbBrandReactNative } from "react-icons/tb";
import { FaNode, FaGitAlt, FaHtml5 } from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiNestjs, SiTypescript, SiPrisma, SiMongodb } from "react-icons/si";
import { ArrowBigDown } from "lucide-react";

export function Tecnologias() {
  const techs = [
    { icon: <TbBrandReactNative />, name: "REACT NATIVE" },
    { icon: <FaNode />, name: "NODE.JS" },
    { icon: <SiTypescript />, name: "TYPESCRIPT" },
    { icon: <RiNextjsFill />, name: "NEXT.JS" },
    { icon: <SiNestjs />, name: "NESTJS" },
    { icon: <FaGitAlt />, name: "GIT" },
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <RiTailwindCssFill />, name: "TAILWIND" },
    { icon: <SiPrisma />, name: "PRISMA" },
    {icon: <SiMongodb /> , name: "MONGODB"}
  ];

  return (
    <section className="px-4 py-10">
      {/* Badge */}
      <h1
        className="
        text-emerald-400 
        border border-emerald-500 
        rounded-3xl 
        px-4 py-2 
        mb-8 
        flex justify-center 
        mx-auto
        max-w-fit
      "
      >
        STACKS
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
        {techs.map((tech) => (
          <div
            key={tech.name}
            className="
              bg-zinc-900 
              flex flex-col items-center justify-center 
              rounded-2xl 
              p-4 
              h-32 
              hover:scale-105 
              transition
            "
          >
            <h1 className="text-emerald-500 text-5xl mb-2">{tech.icon}</h1>
            <h2 className="text-white text-center text-sm sm:text-base">
              {tech.name}
            </h2>
          </div>
        ))}
      </div>

      {/* Seta final */}
      <h1 className="flex items-center justify-center text-white p-5 mt-14 mb-14">
        <ArrowBigDown />
      </h1>
    </section>
  );
}
