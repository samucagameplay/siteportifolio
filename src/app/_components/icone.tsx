import type { Item } from "@/data/grupos";

const desenhos: Record<Item["icone"] | "seta", React.ReactNode> = {
  telegram: <path d="M21 3.5 3 10.7l6.6 2.7L12.4 20.5 21 3.5ZM21 3.5 9.6 13.4" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M16.8 7.2h.01" strokeWidth="2.4" />
    </>
  ),
  curso: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  link: <path d="M9 15 15 9M10 6.5l1.5-1.5a5 5 0 0 1 7 7L17 13.5M14 17.5 12.5 19a5 5 0 0 1-7-7L7 10.5" />,
  seta: <path d="M8 16 16 8M9 8h7v7" />,
};

export function Icone({
  nome,
  className = "",
}: {
  nome: keyof typeof desenhos;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`size-6 shrink-0 ${className}`}
    >
      {desenhos[nome]}
    </svg>
  );
}
