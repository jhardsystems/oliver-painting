import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, MapPin, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "../components/Button";
import { Img } from "../components/Img";
import { Reveal, RollerImage, SplitHeading, ease } from "../components/motion";
import { ProjectCard } from "../components/ProjectCard";
import { DemoBadge } from "../components/Sections";
import { Seo } from "../components/Seo";
import { businessConfig } from "../config/business";
import { getProject, projects } from "../data/projects";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { id = "" } = useParams();
  const project = getProject(id);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const total = project?.gallery.length ?? 0;
  const go = useCallback((d: number) => setLightbox((i) => (i === null ? i : (i + d + total) % total)), [total]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, go]);

  if (!project) return <NotFound />;

  const idx = projects.findIndex((p) => p.id === project.id);
  const next = projects[(idx + 1) % projects.length];
  const related = projects.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 2);

  return (
    <>
      <Seo
        title={`${project.title} · ${project.location} | ${businessConfig.name}`}
        description={project.description.slice(0, 155)}
        path={`/portfolio/${project.id}`}
        noindex={project.demo}
        image={project.cover.replace(/-1920\.webp$/, "-960.webp")}
      />

      <section className="pb-12 pt-32 sm:pt-40">
        <div className="container-x">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" /> Voltar ao portefólio
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">{project.category}</p>
              <SplitHeading as="h1" immediate text={project.title} className="display mt-5 text-[clamp(2.8rem,7vw,6.5rem)]" />
            </div>
            <Reveal delay={0.3} className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-ink">
                <MapPin className="size-4 text-gold-deep" aria-hidden="true" />
                {project.location}
              </p>
              {project.demo && (
                <p className="mt-3">
                  <DemoBadge className="!bg-sand" />
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container-x">
        <button type="button" onClick={() => setLightbox(0)} className="group relative block w-full" aria-label="Ampliar imagem principal">
          <RollerImage src={project.cover} alt={`${project.title} — ${project.location}`} immediate priority parallax={4} sizes="100vw" className="aspect-[16/10] rounded-[var(--radius-xl3)] sm:aspect-[21/10]" />
          <span className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full bg-paper/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
            <Expand className="size-5" aria-hidden="true" />
          </span>
        </button>
      </div>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <dl className="divide-y divide-line border-y border-line text-sm">
            {[
              ["Categoria", project.category],
              ["Localização", project.location],
              ["Imagens", `${project.gallery.length}`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-4">
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-snug">{project.description}</p>
          {project.scope && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <li key={s} className="rounded-full border border-line bg-paper px-4 py-2 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </section>

      <section className="container-x" aria-label="Galeria do projeto">
        <ul className="grid gap-5 sm:grid-cols-2">
          {project.gallery.map((src, i) => (
            <Reveal as="li" key={src + i} delay={(i % 2) * 0.1} className={i % 3 === 0 && project.gallery.length > 2 ? "sm:col-span-2" : ""}>
              <button type="button" onClick={() => setLightbox(i)} className="group relative block w-full overflow-hidden rounded-[var(--radius-xl2)]" aria-label={`Ampliar imagem ${i + 1} de ${project.gallery.length}`}>
                <Img
                  src={src}
                  alt={`${project.title} — imagem ${i + 1}`}
                  sizes={i % 3 === 0 ? "100vw" : "50vw"}
                  className={`w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-105 ${i % 3 === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}
                />
              </button>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="container-x py-24">
        <div className="flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Próximo projeto</p>
            <Link to={`/portfolio/${next.id}`} className="group mt-2 inline-flex items-center gap-4 font-display text-4xl">
              <span className="link-underline">{next.title}</span>
              <ArrowRight className="size-6 transition-transform group-hover:translate-x-2" aria-hidden="true" />
            </Link>
          </div>
          <Button to="/orcamento">Quero um resultado assim</Button>
        </div>
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="display text-4xl">Projetos semelhantes</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} aspect="aspect-[4/3]" sizes="(min-width:640px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        )}
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Imagem ${lightbox + 1} de ${total}`}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={lightbox}
                src={project.gallery[lightbox]}
                alt={`${project.title} — imagem ${lightbox + 1}`}
                className="max-h-[86vh] max-w-full rounded-xl object-contain"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <button type="button" autoFocus onClick={() => setLightbox(null)} className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20" aria-label="Fechar">
              <X className="size-5" />
            </button>
            {total > 1 && (
              <>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20" aria-label="Imagem anterior">
                  <ChevronLeft className="size-6" />
                </button>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20" aria-label="Imagem seguinte">
                  <ChevronRight className="size-6" />
                </button>
              </>
            )}
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-ivory/70">
              {lightbox + 1} / {total}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
