import { AnimatePresence, motion } from "motion/react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ease } from "../components/motion";
import { ProjectCard } from "../components/ProjectCard";
import { CtaBanner, PageIntro } from "../components/Sections";
import { Seo } from "../components/Seo";
import { projectCategories, projects } from "../data/projects";
import { pageSeo } from "../data/seo";

const aspects = ["aspect-[4/5]", "aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[5/4]"];

export default function Portfolio() {
  const s = pageSeo.portfolio;
  const [params, setParams] = useSearchParams();
  const active = (params.get("categoria") as (typeof projectCategories)[number]) || "Todos";
  const list = useMemo(() => (active === "Todos" ? projects : projects.filter((p) => p.category === active)), [active]);
  const counts = useMemo(
    () => Object.fromEntries(projectCategories.map((c) => [c, c === "Todos" ? projects.length : projects.filter((p) => p.category === c).length])),
    [],
  );

  const select = (c: string) => setParams(c === "Todos" ? {} : { categoria: c }, { replace: true, preventScrollReset: true });

  return (
    <>
      <Seo title={s.title} description={s.description} path={s.path} />
      <PageIntro
        eyebrow="Portefólio"
        title="Trabalho que|se *vê.*"
        lead="Uma seleção de espaços residenciais e comerciais. Abra cada projeto para ver mais imagens e detalhes."
      >
        <p className="mt-5 rounded-2xl border border-dashed border-gold/60 bg-paper p-4 text-sm leading-relaxed text-muted">
          <strong className="font-semibold text-ink">Nota:</strong> as imagens atuais são de demonstração e serão substituídas por projetos reais da Oliver Painting.
        </p>
      </PageIntro>

      <div className="container-x">
        <div role="tablist" aria-label="Filtrar projetos por categoria" className="sticky top-20 z-20 -mx-2 flex gap-2 overflow-x-auto px-2 py-3 sm:flex-wrap">
          {projectCategories.map((c) => {
            const on = c === active;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={on}
                onClick={() => select(c)}
                className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${on ? "border-ink text-ivory" : "border-line bg-paper/90 text-ink backdrop-blur hover:border-ink/40"}`}
              >
                {on && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ duration: 0.5, ease }} />}
                <span className="relative">
                  {c} <span className={`ml-1 text-xs ${on ? "text-gold-light" : "text-muted"}`}>{counts[c]}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-10 grid gap-x-8 gap-y-14 pb-10 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                transition={{ duration: 0.7, ease, delay: Math.min(i, 6) * 0.05 }}
                className={i % 3 === 1 ? "lg:mt-16" : ""}
              >
                <ProjectCard project={p} aspect={aspects[i % aspects.length]} sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="py-20 text-center text-muted">Ainda não há projetos nesta categoria.</p>}
      </div>

      <CtaBanner title="Imagine o seu espaço|*renovado.*" />
    </>
  );
}
