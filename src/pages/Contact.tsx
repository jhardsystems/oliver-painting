import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../components/Button";
import { Reveal, RollerImage } from "../components/motion";
import { PageIntro } from "../components/Sections";
import { ServiceAreaMap } from "../components/ServiceAreaMap";
import { Seo } from "../components/Seo";
import { businessConfig, isWhatsappConfigured, serviceLocations, whatsappLink } from "../config/business";
import { pageSeo } from "../data/seo";

function Card({ icon, label, children, href, external }: { icon: ReactNode; label: string; children: ReactNode; href?: string; external?: boolean }) {
  const inner = (
    <>
      <span className="grid size-12 place-items-center rounded-xl bg-ink text-gold-light">{icon}</span>
      <span className="mt-8 block text-xs font-semibold uppercase tracking-[0.22em] text-muted">{label}</span>
      <span className="mt-2 block font-display text-2xl leading-snug text-ink">{children}</span>
      {href && <ArrowUpRight className="absolute right-6 top-6 size-5 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-ink" aria-hidden="true" />}
    </>
  );
  const cls = "group relative block h-full rounded-[var(--radius-xl2)] border border-line bg-paper p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]";
  return href ? (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

const Placeholder = ({ children }: { children: ReactNode }) => <span className="text-muted/80">{children}</span>;

export default function Contact() {
  const s = pageSeo.contact;
  const wa = isWhatsappConfigured();
  return (
    <>
      <Seo title={s.title} description={s.description} path={s.path} />
      <PageIntro
        eyebrow="Contactos"
        title="Vamos falar sobre|o seu *espaço.*"
        lead="Tem um projeto em mente ou uma dúvida? Fale connosco pelo meio que preferir. A forma mais rápida é o pedido de orçamento por WhatsApp."
      />

      <section className="container-x">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal as="li">
            <Card icon={<MessageCircle className="size-5" aria-hidden="true" />} label="WhatsApp" href={wa ? whatsappLink("Olá! Gostaria de obter mais informações sobre os vossos serviços de pintura.") : undefined} external>
              {wa ? "Enviar mensagem" : <Placeholder>Número a definir</Placeholder>}
            </Card>
          </Reveal>
          <Reveal as="li" delay={0.08}>
            <Card icon={<Phone className="size-5" aria-hidden="true" />} label="Telefone" href={businessConfig.phone ? `tel:${businessConfig.phone.replace(/\s/g, "")}` : undefined}>
              {businessConfig.phone || <Placeholder>+351 XXX XXX XXX</Placeholder>}
            </Card>
          </Reveal>
          <Reveal as="li" delay={0.16}>
            <Card icon={<Mail className="size-5" aria-hidden="true" />} label="Email" href={businessConfig.email ? `mailto:${businessConfig.email}` : undefined}>
              {businessConfig.email ? <span className="break-all text-xl">{businessConfig.email}</span> : <Placeholder>email a definir</Placeholder>}
            </Card>
          </Reveal>
          <Reveal as="li" delay={0.24}>
            <Card icon={<Clock className="size-5" aria-hidden="true" />} label="Horário">
              <span className="text-xl">{businessConfig.hours}</span>
            </Card>
          </Reveal>
        </ul>
      </section>

      <section className="container-x grid gap-12 py-24 lg:grid-cols-12 lg:items-center lg:py-32" aria-labelledby="localizacao">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Localização</p>
            <h2 id="localizacao" className="display mt-6 text-[clamp(2.4rem,4.6vw,4.25rem)]">
              Sediados em <span className="italic text-gold-deep">Braga.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              A Oliver Painting tem sede em Braga, Portugal, e desloca-se a todo o Norte do país para realizar trabalhos de pintura residencial e comercial.
            </p>
            <p className="mt-8 flex items-center gap-3 text-sm font-semibold">
              <MapPin className="size-5 text-gold-deep" aria-hidden="true" /> Braga, Portugal
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted">Também servimos: {serviceLocations.filter((c) => c !== "Braga").join(", ")} e arredores.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/orcamento">Pedir orçamento</Button>
              {wa && (
                <Button href={whatsappLink()} external variant="ghost">
                  Abrir WhatsApp
                </Button>
              )}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="rounded-[var(--radius-xl3)] border border-line bg-paper p-4 sm:p-8 lg:col-span-6 lg:col-start-7">
          <ServiceAreaMap />
        </Reveal>
      </section>

      <section className="container-x pb-24">
        <div className="grid overflow-hidden rounded-[var(--radius-xl3)] bg-sand lg:grid-cols-2">
          <RollerImage src="/images/photos/pintor-parede-branca-1920.webp" alt="Pintor a trabalhar numa parede branca de grande dimensão" sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]" />
          <div className="flex flex-col justify-center p-8 sm:p-14">
            <Reveal>
              <p className="eyebrow">Orçamento sem compromisso</p>
              <h2 className="display mt-6 text-[clamp(2.2rem,4vw,3.6rem)]">Descreva o seu projeto em dois minutos.</h2>
              <p className="mt-6 leading-relaxed text-muted">
                Preencha o formulário e a mensagem fica pronta a enviar no WhatsApp, com toda a informação de que precisamos para preparar o seu orçamento.
              </p>
              <div className="mt-8">
                <Button to="/orcamento" variant="primary">
                  Começar pedido
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
