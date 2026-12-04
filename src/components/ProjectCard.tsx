import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { Img } from "./Img";
import { DemoBadge } from "./Sections";

export function ProjectCard({ project, aspect = "aspect-[4/5]", sizes = "(min-width:1024px) 40vw, 100vw" }: { project: Project; aspect?: string; sizes?: string }) {
  return (
    <Link to={`/portfolio/${project.id}`} className="group block" aria-label={`Ver projeto: ${project.title}, ${project.location}`}>
      <div className={`relative overflow-hidden rounded-[var(--radius-xl2)] bg-sand ${aspect}`}>
        <Img
          src={project.cover}
          alt={`${project.title} — ${project.category}, ${project.location}`}
          sizes={sizes}
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {project.demo && <DemoBadge className="absolute left-4 top-4" />}
        <span className="absolute bottom-4 right-4 grid size-12 translate-y-3 place-items-center rounded-full bg-paper text-ink opacity-0 shadow-[var(--shadow-soft)] transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl leading-tight text-ink">
          <span className="link-underline">{project.title}</span>
        </h3>
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{project.location}</p>
      </div>
      <p className="mt-1 text-sm text-gold-deep">{project.category}</p>
    </Link>
  );
}
