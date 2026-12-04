import type { ReactNode } from "react";
import { Button } from "./Button";
import { ParallaxImage, Reveal, SplitHeading } from "./motion";

/** Cabeçalho das páginas interiores */
export function PageIntro({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="relative pb-14 pt-36 sm:pt-44 lg:pb-20">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <SplitHeading as="h1" immediate delay={0.1} text={title} className="display mt-6 text-[clamp(3rem,8vw,7.25rem)] text-ink" />
        </div>
        <Reveal delay={0.35} className="lg:col-span-4 lg:pb-3">
          <p className="max-w-md text-[1.05rem] leading-relaxed text-muted">{lead}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/** Chamada final para ação, com fotografia em paralaxe */
export function CtaBanner({
  title = "Está a pensar renovar o *seu espaço?*",
  text = "Conte-nos o que pretende. Preparamos um orçamento sem compromisso, ajustado ao seu projeto.",
  image = "/images/photos/sala-madeira-1920.webp",
}: {
  title?: string;
  text?: string;
  image?: string;
}) {
  return (
    <section className="container-x py-16 lg:py-24" aria-labelledby="cta-final">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-xl3)] bg-ink">
        <ParallaxImage src={image} alt="" className="absolute inset-0 -z-10 opacity-45" amount={8} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="grid gap-10 px-7 py-16 sm:px-12 lg:grid-cols-12 lg:px-16 lg:py-24">
          <div className="lg:col-span-8">
            <p className="eyebrow !text-gold-light">Orçamento sem compromisso</p>
            <div id="cta-final">
              <SplitHeading text={title} className="display mt-6 text-[clamp(2.6rem,6vw,5.5rem)] text-ivory [&_.text-gold-deep]:!text-gold-light" />
            </div>
          </div>
          <Reveal delay={0.2} className="flex flex-col justify-end gap-8 lg:col-span-4">
            <p className="text-ivory/75 leading-relaxed">{text}</p>
            <div className="flex flex-wrap gap-3">
              <Button to="/orcamento" variant="gold">
                Peça o seu orçamento
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Etiqueta discreta para imagens de demonstração */
export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-paper/90 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted backdrop-blur ${className}`}>
      <span className="size-1.5 rounded-full bg-gold" />
      Imagem de demonstração
    </span>
  );
}
