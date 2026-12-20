/** Trecho de código, com os comentários em outra cor. */
export function Codigo({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <pre
      tabIndex={0}
      className={`overflow-x-auto px-5 py-4 font-mono text-[0.8125rem] leading-relaxed focus-visible:-outline-offset-2 sm:text-sm ${className}`}
    >
      <code>
        {children.split("\n").map((linha, i) => {
          const inicio = linha.indexOf("// ");
          return (
            <span key={i} className="block">
              {inicio < 0 ? linha : linha.slice(0, inicio)}
              {inicio >= 0 && (
                <span className="text-[#f6bd55]">{linha.slice(inicio)}</span>
              )}
            </span>
          );
        })}
      </code>
    </pre>
  );
}
