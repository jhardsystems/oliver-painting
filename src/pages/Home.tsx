import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Building2, Layers, MapPin, PaintRoller, ScanEye } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Img } from "../components/Img";
import { ParallaxImage, Reveal, RollerImage, SplitHeading, ease } from "../components/motion";
import { ProjectCard } from "../components/ProjectCard";
import { CtaBanner } from "../components/Sections";
import { ServiceAreaMap } from "../components/ServiceAreaMap";
import { Seo } from "../components/Seo";
import { Tilt3D } from "../components/Tilt3D";
import { businessConfig, serviceLocations } from "../config/business";
import { featuredProjects } from "../data/projects";
import { pageSeo } from "../data/seo";
import { featuredServices } from "../data/services";

/* ---------------------------------------------------------------- HERO */
function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} className="relative overflow-hidden pb-10 pt-32 sm:pt-36 lg:pb-16 lg:pt-40">
      {/* traço de pincel decorativo, inspirado na pincelada dourada do logótipo */}
      <svg className="pointer-events-none absolute -right-24 top-24 hidden w-[46rem] text-sand lg:block" viewBox="0 0 600 160" aria-hidden="true">
        <motion.path
          d="M10 110 C 120 40, 260 140, 380 70 S 560 60, 590 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="58"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease, delay: 0.6 }}
        />
      </svg>

      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div style={reduce ? undefined : { y: textY }} className="flex flex-col lg:col-span-7 lg:pt-10">
          <motion.h1 className="eyebrow" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>
            Empresa de pintura em Braga
          </motion.h1>
          <SplitHeading
            as="h2"
            immediate
            delay={0.15}
            text="Transformamos espaços.|Damos vida às|*suas ideias.*"
            className="display mt-7 text-[clamp(3.1rem,6.6vw,7.4rem)] text-ink"
          />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.85 }} className="mt-9 max-w-xl">
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              Serviços profissionais de pintura residencial e comercial em Braga e em todo o Norte de Portugal.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/orcamento">Solicite um orçamento</Button>
              <Button to="/portfolio" variant="ghost">
                Conheça o nosso trabalho
              </Button>
            </div>
          </motion.div>
          <motion.a
            href="#sobre"
            className="mt-auto hidden items-center gap-3 pt-14 text-xs font-semibold uppercase tracking-[0.25em] text-muted lg:inline-flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <span className="grid size-10 place-items-center rounded-full border border-ink/15">
              <motion.span animate={reduce ? undefined : { y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
                <ArrowDown className="size-4" aria-hidden="true" />
              </motion.span>
            </span>
            Descubra
          </motion.a>
        </motion.div>

        <div className="relative lg:col-span-5">
          <RollerImage
            src="/images/photos/hero-sala-panoramica-1920.webp"
            alt="Sala de estar contemporânea com paredes claras e grandes janelas sobre a paisagem"
            sizes="(min-width: 1024px) 42vw, 100vw"
            priority
            immediate
            delay={0.35}
            parallax={6}
            className="aspect-[4/5] rounded-[var(--radius-xl3)] shadow-[var(--shadow-lift)] lg:aspect-[3/4]"
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.3 }}
            className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl border border-line bg-paper/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur sm:left-auto sm:right-6 sm:w-80 lg:-left-16 lg:right-auto"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-gold-light">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <span className="text-sm leading-snug">
              <strong className="block font-semibold text-ink">Sede em {businessConfig.city}</strong>
              <span className="text-muted">Serviço em todo o Norte de Portugal</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- MARQUEE */
function LocationsMarquee() {
  const items = [...serviceLocations, "Norte de Portugal"];
  return (
    <div className="mt-12 border-y border-line bg-paper/60 py-5" aria-label={`Localidades servidas: ${serviceLocations.join(", ")}`}>
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]" aria-hidden="true">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10 motion-reduce:animate-none">
          {[...items, ...items].map((c, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl italic text-ink/80 sm:text-3xl">
              {c}
              <span className="size-1.5 rounded-full bg-gold" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- INTRO */
function Intro() {
  const principles = [
    { t: "Preparação", d: "Cada superfície é protegida, limpa e preparada antes da primeira demão." },
    { t: "Precisão", d: "Remates limpos, cores uniformes e atenção a cada pormenor." },
    { t: "Respeito", d: "Trabalhamos com organização e deixamos o espaço limpo no final." },
  ];
  return (
    <section id="sobre" className="relative py-24 lg:py-36" aria-labelledby="intro-title">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <RollerImage
            src="/images/photos/sala-aparador-1920.webp"
            alt="Sala luminosa com paredes brancas, aparador em madeira e luz natural"
            sizes="(min-width:1024px) 38vw, 100vw"
            parallax={5}
            className="aspect-[4/5] rounded-[var(--radius-xl3)]"
          />
          <RollerImage
            src="/images/photos/pintor-rolo-1920.webp"
            alt="Pintor a aplicar tinta numa parede com rolo"
            sizes="(min-width:1024px) 18vw, 45vw"
            delay={0.3}
            className="absolute -bottom-10 -right-4 aspect-[3/4] w-[44%] rounded-2xl border-[6px] border-ivory shadow-[var(--shadow-lift)] sm:-right-8"
          />
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <p className="eyebrow">01 — A Oliver Painting</p>
          </Reveal>
          <div id="intro-title">
            <SplitHeading text="Cada espaço merece|um acabamento|*à altura.*" className="display mt-6 text-[clamp(2.5rem,5.2vw,4.75rem)]" />
          </div>
          <Reveal delay={0.15}>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              A Oliver Painting é uma empresa de pintura sediada em Braga, dedicada à pintura residencial e comercial em todo o Norte de Portugal.
              Acreditamos que um bom trabalho de pintura começa muito antes do primeiro traço de rolo — na preparação, no planeamento e no cuidado
              com cada superfície.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Seja uma sala, uma moradia inteira, um escritório ou uma loja, o nosso objetivo é sempre o mesmo: um acabamento limpo, uniforme e
              duradouro, que valorize o seu espaço.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.t} delay={0.1 * i}>
                <span className="font-display text-sm italic text-gold-deep">0{i + 1}</span>
                <h3 className="mt-2 text-base font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- SERVICES */
function ServicesPreview() {
  const [active, setActive] = useState(0);
  return (
    <section className="relative bg-paper py-24 lg:py-36" aria-labelledby="servicos-title">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">02 — Serviços</p>
            </Reveal>
            <div id="servicos-title">
              <SplitHeading text="Soluções de pintura|para cada *espaço.*" className="display mt-6 text-[clamp(2.5rem,5.2vw,4.75rem)]" />
            </div>
          </div>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-muted">
              Da pintura de interiores à renovação completa de moradias e espaços comerciais, cada projeto é planeado à medida.
            </p>
          </Reveal>
        </div>

        {/* desktop: lista interativa + imagem fixa */}
        <div className="mt-16 hidden gap-12 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[var(--radius-xl3)] bg-sand">
              {/* todas as imagens ficam carregadas; a ativa "passa o rolo" por cima da anterior */}
              {featuredServices.map((s, i) => (
                <motion.div
                  key={s.slug}
                  className="absolute inset-0"
                  style={{ zIndex: i === active ? 2 : 1 }}
                  initial={false}
                  animate={{ clipPath: i === active ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
                  transition={i === active ? { duration: 0.9, ease: [0.65, 0, 0.35, 1] } : { duration: 0, delay: 0.9 }}
                  aria-hidden={i !== active}
                >
                  <Img src={s.image} alt={i === active ? s.imageAlt : ""} sizes="40vw" loading="eager" className="h-full w-full object-cover" />
                </motion.div>
              ))}
              <div className="absolute bottom-5 left-5 rounded-full bg-paper/90 px-4 py-2 text-xs font-semibold tracking-wide backdrop-blur">
                {String(active + 1).padStart(2, "0")} / {String(featuredServices.length).padStart(2, "0")}
              </div>
            </div>
          </div>
          <ul className="lg:col-span-7">
            {featuredServices.map((s, i) => (
              <li key={s.slug} className="border-b border-line first:border-t">
                <Link
                  to={`/servicos#${s.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[3rem_1fr_auto] items-center gap-6 py-8"
                >
                  <span className={`font-display text-lg italic transition-colors ${active === i ? "text-gold-deep" : "text-muted"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className={`block font-display text-[2.4rem] leading-none transition-all duration-500 ${active === i ? "translate-x-2 text-ink" : "text-ink/55"}`}>
                      {s.title}
                    </span>
                    <span
                      className={`grid transition-all duration-500 ${active === i ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <span className="overflow-hidden pl-2 text-muted">{s.short}</span>
                    </span>
                  </span>
                  <span
                    className={`grid size-12 place-items-center rounded-full border transition-all duration-500 ${
                      active === i ? "rotate-45 border-ink bg-ink text-ivory" : "border-line text-ink"
                    }`}
                  >
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* móvel: cartões */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:hidden">
          {featuredServices.map((s) => (
            <Link key={s.slug} to={`/servicos#${s.slug}`} className="w-[78%] shrink-0 snap-start sm:w-[45%]">
              <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-xl2)]">
                <Img src={s.image} alt={s.imageAlt} sizes="80vw" className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-4 font-display text-2xl">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.short}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold-deep">
                Saber mais <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <Reveal className="mt-14">
          <Button to="/servicos" variant="ghost">
            Ver todos os serviços
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- PORTFOLIO */
function PortfolioPreview() {
  const layout = [
    "lg:col-span-7 [&_.aspect]:aspect-[4/3]",
    "lg:col-span-5 lg:mt-28",
    "lg:col-span-4",
    "lg:col-span-4 lg:mt-20",
    "lg:col-span-4",
  ];
  const aspects = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[3/4]", "aspect-[3/4]"];
  return (
    <section className="py-24 lg:py-36" aria-labelledby="portfolio-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">03 — Portefólio</p>
            </Reveal>
            <div id="portfolio-title">
              <SplitHeading text="Espaços que falam|por *si.*" className="display mt-6 text-[clamp(2.5rem,5.2vw,4.75rem)]" />
            </div>
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-sm leading-relaxed text-muted">
              As imagens apresentadas são conteúdo de demonstração e serão substituídas por projetos reais da Oliver Painting.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          {featuredProjects.slice(0, 5).map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.1} className={layout[i]}>
              <ProjectCard project={p} aspect={aspects[i]} sizes={i === 0 ? "(min-width:1024px) 55vw, 100vw" : "(min-width:1024px) 35vw, 100vw"} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <Button to="/portfolio">Ver portefólio completo</Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- WHY */
function WhyUs() {
  const items = [
    { icon: ScanEye, t: "Atenção ao detalhe", d: "Remates, rodapés, aros e cantos tratados com o mesmo cuidado que as grandes superfícies." },
    { icon: PaintRoller, t: "Acabamentos cuidados", d: "Cores uniformes, superfícies lisas e um resultado final limpo e duradouro." },
    { icon: Layers, t: "Preparação profissional", d: "Proteção do espaço, limpeza e reparação de superfícies antes de pintar." },
    { icon: Building2, t: "Residencial e comercial", d: "Casas, apartamentos, moradias, escritórios, lojas e outros espaços comerciais." },
    { icon: MapPin, t: "Serviço no Norte de Portugal", d: "Sediados em Braga, trabalhamos em todo o Norte, do Minho ao Porto e Trás-os-Montes." },
  ];
  return (
    <section className="container-x" aria-labelledby="porque-title">
      <div className="relative overflow-hidden rounded-[var(--radius-xl3)] bg-ink px-6 py-20 text-ivory sm:px-12 lg:px-16 lg:py-28">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full border border-gold/15" />
        <div className="pointer-events-none absolute -right-20 -top-20 size-[22rem] rounded-full border border-gold/20" />
        <div className="relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow !text-gold-light">04 — Porquê nós</p>
            </Reveal>
            <div id="porque-title">
              <SplitHeading
                text="Porque escolher a|*Oliver Painting*"
                className="display mt-6 text-[clamp(2.4rem,4.6vw,4.25rem)] text-ivory [&_.text-gold-deep]:!text-gold-light"
              />
            </div>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md leading-relaxed text-ivory/70">
                Um trabalho de pintura bem feito nota-se nos pormenores. É aí que concentramos a nossa atenção.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-10 overflow-hidden rounded-2xl">
              <ParallaxImage src="/images/photos/pintor-escada-1920.webp" alt="Pintor em escadote a pintar uma parede alta" className="aspect-[16/10]" amount={8} sizes="(min-width:1024px) 35vw, 100vw" />
            </Reveal>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-2xl bg-ivory/10 sm:grid-cols-2 lg:col-span-7">
            {items.map(({ icon: Icon, t, d }, i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className={`group bg-ink p-8 transition-colors duration-500 hover:bg-ink-soft ${i === 4 ? "sm:col-span-2" : ""}`}>
                <Icon className="size-7 text-gold-light transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-6 font-display text-2xl text-ivory">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- PROCESS */
function Process() {
  const steps = [
    { t: "Contacto", d: "Descreva-nos o seu projeto através do formulário ou do WhatsApp." },
    { t: "Avaliação", d: "Analisamos o espaço e as superfícies e esclarecemos as suas dúvidas." },
    { t: "Orçamento", d: "Recebe uma proposta clara, sem compromisso." },
    { t: "Execução", d: "Preparamos, pintamos e entregamos o espaço limpo." },
  ];
  return (
    <section className="overflow-hidden py-24 lg:py-32" aria-labelledby="processo-title">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">05 — Como trabalhamos</p>
            </Reveal>
            <div id="processo-title">
              <SplitHeading text="Um processo simples,|do primeiro contacto|ao *último retoque.*" className="display mt-6 text-[clamp(2.4rem,4.6vw,4.25rem)]" />
            </div>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">
                Sabemos que ter obras em casa ou no local de trabalho exige confiança. Por isso, cada etapa é clara e combinada consigo.
              </p>
            </Reveal>
          </div>
          <motion.div
            className="relative lg:col-span-6"
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.4, ease }}
          >
            <div className="absolute inset-[8%] -z-10 rounded-full bg-gradient-to-br from-sand via-ivory to-transparent blur-2xl" />
            <Tilt3D max={9}>
              <img
                src="/images/3d/casa-3d-1200.webp"
                srcSet="/images/3d/casa-3d-640.webp 640w, /images/3d/casa-3d-1200.webp 1200w"
                sizes="(min-width:1024px) 45vw, 90vw"
                width={1200}
                height={786}
                loading="lazy"
                alt="Render 3D de uma moradia contemporânea em azul-noite e dourado, com um rolo de pintura a deixar uma pincelada dourada"
                className="w-full select-none drop-shadow-[0_30px_40px_rgba(11,27,51,0.18)]"
                draggable={false}
              />
            </Tilt3D>
          </motion.div>
        </div>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.1} className="relative border-t border-ink/15 pt-6">
              <motion.span
                className="absolute -top-px left-0 h-px bg-gold"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.2, ease }}
              />
              <span className="font-display text-5xl italic text-gold/70">{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- AREA */
function ServiceArea() {
  return (
    <section className="bg-paper py-24 lg:py-36" aria-labelledby="area-title">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">06 — Área de serviço</p>
          </Reveal>
          <div id="area-title">
            <SplitHeading text="Levamos qualidade|a todo o *Norte.*" className="display mt-6 text-[clamp(2.5rem,5.2vw,4.75rem)]" />
          </div>
          <Reveal delay={0.15}>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              Estamos sediados em Braga e realizamos trabalhos de pintura nas localidades vizinhas e em todo o Norte de Portugal — do Minho ao
              Grande Porto e a Trás-os-Montes.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="mt-10 flex flex-wrap gap-2">
              {serviceLocations.map((c) => (
                <li key={c} className={`rounded-full border px-4 py-2 text-sm ${c === "Braga" ? "border-ink bg-ink text-ivory" : "border-line bg-ivory text-ink"}`}>
                  {c}
                </li>
              ))}
              <li className="rounded-full border border-dashed border-gold px-4 py-2 text-sm text-gold-deep">e arredores</li>
            </ul>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <Button to="/orcamento" variant="ghost">
              Verificar disponibilidade
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="rounded-[var(--radius-xl3)] border border-line bg-ivory p-4 sm:p-8 lg:col-span-6 lg:col-start-7">
          <ServiceAreaMap />
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  const s = pageSeo.home;
  return (
    <>
      <Seo title={s.title} description={s.description} path={s.path} />
      <Hero />
      <LocationsMarquee />
      <Intro />
      <ServicesPreview />
      <PortfolioPreview />
      <WhyUs />
      <Process />
      <ServiceArea />
      <CtaBanner />
    </>
  );
}
