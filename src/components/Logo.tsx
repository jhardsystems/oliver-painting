/**
 * Logótipo em versão horizontal para fundos claros, derivado do logótipo
 * oficial (casa contemporânea + "OLIVER / PAINTING" com filetes dourados).
 * O logótipo original completo é usado no rodapé (fundo azul-noite).
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "dark" ? "text-ink" : "text-ivory";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 44 40" className="h-9 w-auto shrink-0" aria-hidden="true">
        <path d="M4 18 22 5l18 13" fill="none" stroke="var(--color-gold)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 17v18h26V17" fill="none" stroke="currentColor" strokeWidth="1.6" className={text} strokeLinejoin="round" />
        <rect x="14" y="22" width="7" height="13" fill="var(--color-gold)" opacity=".85" />
        <path d="M24 22h7v6h-7z" fill="none" stroke="currentColor" strokeWidth="1.4" className={text} />
        <path d="M2 38h40" stroke="var(--color-gold)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className={`flex flex-col leading-none ${text}`}>
        <span className="font-display text-[1.45rem] font-semibold tracking-[0.16em]">OLIVER</span>
        <span className="mt-1 flex items-center gap-1.5 text-[0.52rem] font-semibold tracking-[0.48em] text-gold-deep">
          <span className="h-px w-3 bg-gold/70" />
          PAINTING
          <span className="h-px w-3 bg-gold/70" />
        </span>
      </span>
    </span>
  );
}
