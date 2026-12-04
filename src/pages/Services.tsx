import { Check } from "lucide-react";
import { Button } from "../components/Button";
import { Reveal, RollerImage } from "../components/motion";
import { CtaBanner, PageIntro } from "../components/Sections";
import { Seo } from "../components/Seo";
import { faqs, pageSeo } from "../data/seo";
import { services } from "../data/services";

export default function Services() {
  const s = pageSeo.services;
  return (
    <>
      <Seo title={s.title} description={s.description} path={s.path} />
      <PageIntro
        eyebrow="Braga · Porto · Norte de Portugal"
        title="Serviços de pintura|feitos com *método.*"
        lead="Serviços de pintura residencial e comercial em Braga, Porto, Guimarães e em todo o Norte de Portugal. Escolha o serviço e descubra como trabalhamos."
      />

      {/* índice dos serviços */}
      <nav aria-label="Índice de serviços" className="container-x">
        <ul className="flex flex-wrap gap-2 border-y border-line py-6">
          {services.map((sv, i) => (
            <li key={sv.slug}>
              <a href={`#${sv.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-ivory">
                <span className="font-display italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                {sv.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x py-20 lg:py-28">
        {services.map((sv, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={sv.slug} id={sv.slug} className="grid scroll-mt-28 gap-10 border-b border-line py-16 first:pt-0 last:border-0 lg:grid-cols-12 lg:gap-16 lg:py-24" aria-labelledby={`${sv.slug}-t`}>
              <div className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                <RollerImage
                  src={sv.image}
                  alt={sv.imageAlt}
                  sizes="(min-width:1024px) 46vw, 100vw"
                  parallax={5}
                  className={`rounded-[var(--radius-xl3)] ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}`}
                />
              </div>
              <div className={`flex flex-col justify-center lg:col-span-5 ${flip ? "lg:order-1" : "lg:col-start-8"}`}>
                <Reveal>
                  <p className="eyebrow">Serviço {String(i + 1).padStart(2, "0")}</p>
                  <h2 id={`${sv.slug}-t`} className="display mt-5 text-[clamp(2.3rem,4.2vw,3.6rem)]">
                    {sv.title}
                  </h2>
                  <p className="mt-6 text-lg leading-relaxed text-muted">{sv.description}</p>
                </Reveal>
                <Reveal delay={0.15}>
                  <h3 className="mt-9 text-xs font-semibold uppercase tracking-[0.22em] text-ink">O que inclui</h3>
                  <ul className="mt-4 space-y-3">
                    {sv.benefits.map((b) => (
                      <li key={b} className="flex gap-3 text-[0.98rem] leading-relaxed">
                        <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-deep">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10">
                    <Button to={`/orcamento?servico=${encodeURIComponent(sv.title)}`}>Pedir orçamento</Button>
                  </div>
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>

      <section className="bg-paper py-20 lg:py-28" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 id="faq-title" className="display mt-5 text-[clamp(2.2rem,4vw,3.4rem)]">
              Antes de começar
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner image="/images/photos/quarto-elegante-1920.webp" />
    </>
  );
}
