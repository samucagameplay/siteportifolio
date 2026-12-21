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
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.2 5 2.8-5 2.8V9.2Z" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.25.82-.57l-.01-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"
    />
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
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
