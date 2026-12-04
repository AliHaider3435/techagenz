import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content";

interface ProjectCardProps {
  project: CaseStudy;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
      <div className="aspect-[1.4] overflow-hidden rounded-xl border border-border bg-muted">
        <img
          src={project.coverImage}
          alt={project.coverImageAlt || project.title}
          title={project.shortTitle || project.title}
          width={720}
          height={514}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
        />
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted-foreground">
          {project.category} <span aria-hidden="true">/</span> {project.clientType}
        </p>
        <h3 className="mt-2 text-lg font-medium leading-snug text-foreground transition-colors group-hover:text-brand">
          {project.shortTitle}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.formulaSummary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
          View case study
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default ProjectCard;
