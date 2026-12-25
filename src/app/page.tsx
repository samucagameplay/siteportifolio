import Image from "next/image";
import { MobileMenu } from "./mobile-menu";
import { ConceptCards } from "./concept-cards";

const navLinks = [
  { label: "Conteúdo", href: "#conteudo" },
  { label: "E-book grátis", href: "#ebook" },
  { label: "Curso", href: "#curso" },
  { label: "Serviços", href: "#servicos" },
];

function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-[70px] max-w-[1208px] items-center justify-between px-6">
        <a
          href="#"
          className="flex items-center gap-1.5 font-mono text-[22px] font-bold tracking-tight"
        >
          samuelfelipe
          <span className="inline-block size-2.5 rounded-full bg-brand" />
          <span className="text-brand">dev</span>
        </a>

        <nav className="flex items-center gap-7">
          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[15px] font-bold text-muted transition-colors hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            className="hidden rounded-2xl border-2 border-brand px-5 py-2.5 text-[15px] font-bold text-brand transition-colors hover:bg-brand hover:text-bg md:block"
          >
            Contato
          </a>
        </nav>
        <MobileMenu links={navLinks} />
      </div>
    </header>
  );
}

function CodeCard() {
  return (
    <div className="card-glow rounded-[20px] px-5 py-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ef6b5b]" />
          <span className="size-3 rounded-full bg-[#f4bf4f]" />
          <span className="size-3 rounded-full bg-[#61c454]" />
        </div>
        <span className="font-mono text-sm text-muted">futuro.js</span>
      </div>
      <p className="mt-4 font-mono text-[15px]">
        <span className="text-brand">let</span> sonho ={" "}
        <span className="text-brand">&quot;ser dev&quot;</span>;
        <span className="cursor-blink">_</span>
      </p>
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-[1208px] items-center gap-14 px-6 py-16 lg:min-h-[calc(100svh-70px)] lg:grid-cols-[1fr_482px] lg:content-center lg:py-12">
      <div>
        <p className="font-mono text-[15px] font-semibold text-brand">
          {"{ iniciantes_sem_enrolacao }"}
        </p>

        <h1 className="mt-6 text-5xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[64px]">
          Programação explicada como se você tivesse{" "}
          <span className="text-brand">5 anos</span>
        </h1>

        <p className="mt-10 max-w-2xl text-lg text-muted lg:mt-24">
          Vídeos curtos, exemplos simples e zero enrolação pra você sair do
          zero.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#ebook"
            className="rounded-2xl bg-brand px-7 py-5 text-base font-bold text-bg transition-colors hover:bg-brand-strong"
          >
            Pegar o e-book grátis
          </a>
          <a
            href="#conteudo"
            className="flex items-center gap-3 rounded-2xl border-2 border-brand px-7 py-5 text-base font-bold text-brand transition-colors hover:bg-brand/10"
          >
            <svg
              viewBox="0 0 10 12"
              className="size-3 fill-current"
              aria-hidden="true"
            >
              <path d="M0 0l10 6-10 6z" />
            </svg>
            Ver os vídeos
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="card-glow rounded-[22px] p-[18px]">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#1a1b1d]">
            <Image
              src="/robo.png"
              alt="Robô branco com rosto sorridente verde acenando"
              fill
              preload
              sizes="(min-width: 1024px) 446px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <CodeCard />
      </div>
    </section>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "size-8 shrink-0 text-brand",
  "aria-hidden": true,
};

const ClapperIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="8" width="18" height="12" rx="2" />
    <path d="M3 8l2-4h14l2 4M8 4l-2 4M13 4l-2 4M18 4l-2 4" />
  </svg>
);

const ChatIcon = () => (
  <svg {...iconProps}>
    <path d="M14 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8l3-3h6a2 2 0 0 0 2-1z" />
    <path d="M14 9h5a2 2 0 0 1 2 2v9l-3-3h-6a2 2 0 0 1-2-2v-1" />
  </svg>
);

const PlayIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M10 9l5 3-5 3z" fill="currentColor" />
  </svg>
);

function Highlights() {
  return (
    <section className="border-t border-line bg-[#191b1c]">
      <div className="mx-auto grid max-w-[1208px] gap-7 px-6 py-9 md:grid-cols-3">
        <div className="flex items-center justify-between gap-4 rounded-3xl border border-line bg-surface-2 px-7 py-9">
          <div>
            <p className="text-3xl font-extrabold tracking-tight text-brand">
              +10 vídeos
            </p>
            <p className="mt-2 text-sm text-muted">
              Explicações rápidas no Reels e TikTok
            </p>
          </div>
          <ClapperIcon />
        </div>

        <div className="flex items-center justify-between gap-4 rounded-3xl border border-line bg-surface-2 px-7 py-9">
          <div>
            <p className="text-[22px] leading-tight font-bold">
              Grupo de dúvidas no Telegram
            </p>
            <p className="mt-2 font-mono text-[13px] font-bold text-brand">
              +5 iniciantes aprendendo juntos
            </p>
          </div>
          <ChatIcon />
        </div>

        <div className="flex items-center justify-between gap-4 rounded-3xl border border-line bg-surface-2 px-7 py-9">
          <div>
            <p className="text-[22px] leading-tight font-bold">
              Aulas no YouTube
            </p>
            <p className="mt-2 font-mono text-[13px] font-bold text-brand">
              +5 aulas completas passo a passo
            </p>
          </div>
          <PlayIcon />
        </div>
      </div>
    </section>
  );
}

function Content() {
  return (
    <section id="conteudo" className="scroll-mt-4 bg-surface-2">
      <div className="mx-auto max-w-[1208px] px-6 py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold text-brand">
              {"// CONTEÚDO"}
            </p>
            <h2 className="mt-3 text-4xl leading-tight font-extrabold tracking-tight md:text-[40px]">
              Conceitos difíceis em
              <br className="hidden md:block" /> menos de 1 minuto
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Sem termos complicados. Escolha um tema e aperte o play.
          </p>
        </div>
        <ConceptCards />
      </div>
    </section>
  );
}

const TELEGRAM_URL = "https://t.me/samuelfelipedev";

const ebookItems = [
  "As ferramentas de IA para roteiro, voz e edição",
  "Passo a passo completo da ideia até o vídeo publicado",
  "Prompts prontos pra você copiar e adaptar",
];

function Ebook() {
  return (
    <section id="ebook" className="scroll-mt-4 bg-[#1b1d1e]">
      <div className="mx-auto max-w-[1208px] px-6 py-20">
        <div className="card-glow rounded-3xl bg-surface-2! p-6 md:p-8">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="size-3 rounded-full bg-[#ef6b5b]" />
              <span className="size-3 rounded-full bg-[#f4bf4f]" />
              <span className="size-3 rounded-full bg-[#61c454]" />
            </div>
            <span className="rounded-full bg-[#f4bf4f] px-3 py-1 font-mono text-xs font-bold text-bg">
              GRÁTIS
            </span>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_400px]">
            <div>
              <p className="font-mono text-xs font-bold text-brand">
                E-BOOK_IA.PDF
              </p>
              <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight md:text-[40px]">
                Como eu crio vídeos de programação com IA
              </h2>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-brand px-6 py-4 text-[15px] font-bold text-bg transition-colors hover:bg-brand-strong"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                  aria-hidden="true"
                >
                  <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                </svg>
                Entrar no grupo do Telegram e baixar
              </a>
            </div>

            <ul className="flex flex-col gap-5 rounded-2xl bg-[#1b1c1e] p-6">
              {ebookItems.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[15px] leading-snug font-semibold"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 size-[18px] shrink-0 text-brand"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12.5l2.5 2.5L16 9.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const COURSE_URL = "https://go.hotmart.com/Q109085416V?src=site";

const courseItems = [
  "Para quem já programa um pouco e quer ir mais longe",
  "Curso do Sujeito Programador, vendido pela Hotmart",
  "A assinatura do Claude é paga à parte",
];

function Course() {
  return (
    <section id="curso" className="scroll-mt-4 bg-surface-2">
      <div className="mx-auto max-w-[1208px] px-6 py-20">
        <div className="card-glow rounded-3xl p-6 md:p-8">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="size-3 rounded-full bg-[#ef6b5b]" />
              <span className="size-3 rounded-full bg-[#f4bf4f]" />
              <span className="size-3 rounded-full bg-[#61c454]" />
            </div>
            <span className="rounded-full bg-brand/10 px-3 py-1 font-mono text-xs font-bold text-brand">
              INDICAÇÃO
            </span>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_400px]">
            <div>
              <p className="font-mono text-xs font-bold text-brand">
                {"// CURSO QUE EU RECOMENDO"}
              </p>
              <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight md:text-[40px]">
                Formação Claude Code, do Sujeito Programador
              </h2>
              <p className="mt-4 max-w-xl text-muted">
                Quando você já tiver o básico, esse é o próximo passo que eu
                indico pra programar com IA de verdade.
              </p>
              <a
                href={COURSE_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-brand px-6 py-4 text-[15px] font-bold text-bg transition-colors hover:bg-brand-strong"
              >
                Conhecer o curso
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>

            <ul className="flex flex-col gap-5 rounded-2xl bg-surface-2 p-6">
              {courseItems.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-snug font-semibold">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 size-[18px] shrink-0 text-brand"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12.5l2.5 2.5L16 9.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const WHATSAPP_NUMBER ="5514997845687";
const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Olá! Vim pelo site e quero um orçamento.",
    )}`
  : "#";

const smallIcon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "size-[18px] text-brand",
  "aria-hidden": true,
};

const services = [
  {
    title: "Sites profissionais",
    description:
      "Páginas rápidas, modernas e pensadas para converter clientes no celular e no computador.",
    icon: (
      <svg {...smallIcon}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
      </svg>
    ),
  },
  {
    title: "Atendimento automático no WhatsApp",
    description:
      "Robôs de atendimento que respondem dúvidas, qualificam clientes e agendam horários 24h.",
    icon: (
      <svg {...smallIcon}>
        <rect x="4" y="8" width="16" height="12" rx="3" />
        <path d="M12 4v4M9 13h.01M15 13h.01M9.5 17h5" />
      </svg>
    ),
  },
  {
    title: "Vídeos animados para redes sociais",
    description:
      "Vídeos curtos com ritmo, legendas dinâmicas e visual marcante para chamar atenção no feed.",
    icon: (
      <svg {...smallIcon}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M10 9.5l4.5 2.5-4.5 2.5z" fill="currentColor" />
      </svg>
    ),
  },
];

function Services() {
  return (
    <section id="servicos" className="scroll-mt-4 bg-[#1b1d1e]">
      <div className="mx-auto max-w-[1208px] px-6 py-20">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_320px]">
          <div>
            <p className="font-mono text-xs font-bold text-brand">
              {"// SERVIÇOS"}
            </p>
            <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight md:text-[40px]">
              Quer um site ou automação
              <br className="hidden md:block" /> pro seu negócio?
            </h2>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-brand px-6 py-4 text-[15px] font-bold text-bg transition-colors hover:bg-brand-strong"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M4 5h16v11H8l-4 4z" />
                <path d="M8 9h8M8 12h5" />
              </svg>
              Pedir orçamento no WhatsApp
            </a>
          </div>

          <div className="card-glow mx-auto w-full max-w-[320px] rounded-3xl p-3">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#1a1b1d]">
              <Image
                src="/robo-servicos.png"
                alt="Robô branco de capacete amarelo segurando uma chave inglesa e acenando"
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="card-glow rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ef6b5b]" />
                  <span className="size-2.5 rounded-full bg-[#f4bf4f]" />
                  <span className="size-2.5 rounded-full bg-[#61c454]" />
                </div>
                {service.icon}
              </div>
              <h3 className="mt-5 text-xl leading-snug font-bold">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/samuelfelipe.dev/" },
  { label: "YouTube", href: "https://www.youtube.com/@samuelfelipedev" },
  { label: "TikTok", href: "https://www.tiktok.com/@samuelfelipe.dev" },
  { label: "Telegram", href: TELEGRAM_URL },
  { label: "WhatsApp", href: WHATSAPP_URL, highlight: true },
];

function Footer() {
  return (
    <footer id="contato" className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-[1208px] flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#"
            className="flex items-center gap-1 font-mono text-base font-bold tracking-tight"
          >
            samuelfelipe
            <span className="inline-block size-2 rounded-full bg-brand" />
            <span className="text-brand">dev</span>
          </a>
          <p className="mt-2 font-mono text-xs text-muted">
            © 2026 samuelfelipe.dev. Todos os direitos reservados.
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block rounded-xl border px-4 py-2.5 font-mono text-xs font-bold transition-colors ${
                  link.highlight
                    ? "border-brand/60 text-brand hover:bg-brand/10"
                    : "border-line bg-surface-2 text-text hover:border-brand/60 hover:text-brand"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Highlights />
        <Content />
        <Ebook />
        <Course />
        <Services />
      </main>
      <Footer />
    </>
  );
}
