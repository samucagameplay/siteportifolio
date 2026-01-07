import Link from "next/link";
import { MdOutlineEmail } from "react-icons/md";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const whatsappMessage = encodeURIComponent(
    "Olá! Vi seu portfólio e gostaria de conversar."
  );

  return (
    <footer className="border-t border-white/10 bg-zinc-950 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">
        {/* Branding */}
        <div className="flex flex-col gap-3">
          <h2 className="text-white text-xl font-semibold">Samuel Felipe</h2>
          <p className="text-white/60 text-sm">
            Full Stack Developer focado em aplicações modernas, performáticas e
            escaláveis.
          </p>
        </div>

        {/* Contato */}
        <div className="flex flex-col gap-3">
          <h3 className="text-white font-medium">Contato</h3>

          <a
            href="mailto:samuel.felipe.2045@gmail.com"
            className="text-white/70 hover:text-emerald-400 transition"
          >
            samuel.felipe.2045@gmail.com
          </a>

          <a
            href={`https://wa.me/5514997845687?text=${whatsappMessage}`}
            target="_blank"
            className="text-white/70 hover:text-emerald-400 transition"
          >
            (14) 99784-5687
          </a>
        </div>

    
        <div className="flex flex-col gap-3">
          <h3 className="text-white font-medium">Social</h3>

          <div className="flex gap-4 text-xl">
           

            <a
              href="https://linkedin.com/in/seuperfil"
              target="_blank"
              className="text-white/70 hover:text-white transition"
            >
              <FaLinkedin />
            </a>

            <a
              href={`https://wa.me/5514997845687?text=${whatsappMessage}`}
              target="_blank"
              className="text-white/70 hover:text-white transition"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-4 text-center text-white/50 text-sm">
        © {new Date().getFullYear()} Samuel Felipe. Todos os direitos
        reservados.
      </div>
    </footer>
  );
}
