import { getDataProject } from "@/utils/actions/get-data";
import { ArrowBigDown } from "lucide-react";
import Image from "next/image";

export async function Project() {
  const data = await getDataProject();

  return (
    <section id="projeto" className="px-4">
      {/* Seta */}
      <h1 className="flex items-center justify-center text-white p-5 mt-14 mb-14">
        <ArrowBigDown />
      </h1>

      {/* Badge */}
      <h1
        className="
        text-emerald-400 
        border border-emerald-500 
        rounded-3xl 
        p-2 
        mb-6 
        flex justify-center 
        max-w-fit 
        mx-auto
      "
      >
        PORTIFÓLIO
      </h1>

      {/* Título */}
      <h1 className="text-white text-2xl text-center mb-10">
        PROJETOS SELECIONADOS
      </h1>

      {/* LISTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {data?.object?.metadata?.projects?.map((project) => (
          <div
            key={project.description_project}
            className="
              bg-zinc-900 
              rounded-2xl 
              p-4 
              flex 
              flex-col
              hover:scale-[1.02]
              transition
            "
          >
            {/* Imagem */}
            <Image
              src={project.image_project.imgix_url}
              alt={project.title_project}
              width={600}
              height={400}
              quality={100}
              priority
              className="object-cover rounded-xl w-full h-48"
            />

            {/* Conteúdo */}
            <div className="mt-4">
              <h1 className="text-white text-xl mb-2">
                {project.title_project}
              </h1>

              <h2 className="text-zinc-400 text-sm leading-relaxed">
                {project.description_project}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Seta final */}
      <h1 className="flex items-center justify-center text-white p-5 mt-16 mb-16">
        <ArrowBigDown />
      </h1>
    </section>
  );
}
