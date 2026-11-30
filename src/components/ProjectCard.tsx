import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects, slugify } from "@/lib/site";

export function ProjectCard({ project, stagger = false }: { project: (typeof projects)[number]; stagger?: boolean }) {
  return <Link to="/work/$slug" params={{ slug: slugify(project.title) }} className={`bloom-in group block ${stagger ? "md:mt-24" : ""}`}>
    <div className="project-card-image lift grain"><img src={project.img} alt={`${project.title} — ${project.kind}`} loading="lazy" /><span className="project-card-flower" aria-hidden>✿</span></div>
    <div className="mt-5 flex items-baseline justify-between gap-4"><h3 className="font-display text-4xl italic group-hover:text-primary">{project.title}</h3><ArrowUpRight className="h-5 w-5 shrink-0" /></div>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.blurb}</p>
    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs uppercase"><span className="text-primary">{project.kind}</span><span className="ml-auto text-muted-foreground">{project.year}</span></div>
  </Link>;
}