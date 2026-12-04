import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "gold" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-navy",
  gold: "bg-gold text-ink hover:bg-gold-light",
  ghost: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  light: "border border-ivory/30 text-ivory hover:bg-ivory hover:text-ink",
};

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: Variant;
  icon?: ReactNode | false;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  external?: boolean;
};

/** Botão com micro-interação: o ícone desloca-se e roda ligeiramente no hover */
export function Button({ children, to, href, variant = "primary", icon, className = "", onClick, type = "button", external }: Props) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-[0.92rem] font-semibold tracking-wide transition-all duration-500 ease-[var(--ease-soft)] active:scale-[0.98] ${styles[variant]} ${className}`;
  const iconEl =
    icon === false ? null : (
      <span className="relative grid size-7 place-items-center overflow-hidden rounded-full bg-current/10 transition-transform duration-500 group-hover:rotate-45">
        {icon ?? <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />}
      </span>
    );
  const content = (
    <>
      <span>{children}</span>
      {iconEl}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  return (
    <button type={type} className={cls} onClick={onClick}>
      {content}
    </button>
  );
}
