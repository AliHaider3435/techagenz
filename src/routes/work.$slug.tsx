import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProjectCard from "@/components/ProjectCard";
import { getProjectBySlug, getRelatedProjects, siteConfig } from "@/content";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) {
      throw notFound();
    }
    return { project, related: getRelatedProjects(params.slug, 2) };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) {
      return { meta: [{ title: "Case Study Not Found — Tech Agenz" }] };
    }

    return {
      meta: [
        { title: project.seo?.title || `${project.title} — Case Study | Tech Agenz` },
        { name: "description", content: project.seo?.description || project.formulaSummary },
        { property: "og:title", content: project.seo?.title || `${project.title} — Tech Agenz` },
        {
          property: "og:description",
          content: project.seo?.description || project.formulaSummary,
        },
        { property: "og:image", content: new URL(project.coverImage, siteConfig.url).toString() },
        { property: "og:image:alt", content: project.shortTitle || project.title },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://techagenz.com/work/${project.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: project.seo?.title || `${project.title} — Tech Agenz` },
        {
          name: "twitter:description",
          content: project.seo?.description || project.formulaSummary,
        },
        { name: "twitter:image", content: new URL(project.coverImage, siteConfig.url).toString() },
        { name: "twitter:image:alt", content: project.shortTitle || project.title },
      ],
      links: [{ rel: "canonical", href: `https://techagenz.com/work/${project.slug}` }],
    };
  },
  component: CaseStudyDetailPage,
});

function CaseStudyDetailPage() {
  const { project, related } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-foreground">
                Home
              </Link>
              <span aria-hidden="true" className="text-muted-foreground">
                /
              </span>
              <Link to="/work" className="text-muted-foreground hover:text-foreground">
                Portfolio
              </Link>
              <span aria-hidden="true" className="text-muted-foreground">
                /
              </span>
              <span aria-current="page">{project.shortTitle}</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {project.category} <span aria-hidden="true">/</span> {project.clientType}
                </p>
                <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{project.title}</h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  {project.formulaSummary}
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <img
                  src={project.coverImage}
                  alt={project.coverImageAlt || project.title}
                  title={project.shortTitle || project.title}
                  width={1280}
                  height={720}
                  loading="eager"
                  className="aspect-video h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-sm font-medium text-muted-foreground">The problem</p>
              <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">{project.problem.heading}</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                {project.problem.description}
              </p>
              <ul className="mt-5 space-y-3">
                {project.problem.painPoints.map((point) => (
                  <li key={point} className="border-l border-border pl-4 text-sm leading-6">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">The approach</p>
              <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">
                {project.solution.heading}
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                {project.solution.description}
              </p>
              <ul className="mt-5 space-y-3">
                {project.solution.keyDeliverables.map((item) => (
                  <li key={item} className="border-l border-border pl-4 text-sm leading-6">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Technology</p>
              <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">
                Tools selected for this project
              </h2>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-medium text-muted-foreground">Workflow</h2>
              <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
                {project.architecture.overview}
              </p>
              <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {project.architecture.flowSteps.map((step) => (
                  <li key={step.step} className="border-t border-border pt-4">
                    <h3 className="text-base font-medium">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="border-t border-border px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-medium text-muted-foreground">Capabilities</p>
            <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">What the system includes</h2>
            <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {project.keyFeatures.map((feature) => (
                <article key={feature.title} className="border-t border-border py-5">
                  <h3 className="text-base font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Discuss a similar project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to portfolio
              </Link>
            </div>
          </div>
        </section>

        {project.evidence ? (
          <section className="border-t border-border px-5 py-16 sm:px-8">
            <div className="mx-auto max-w-7xl">
              <p className="text-sm font-medium text-muted-foreground">Results and evidence</p>
              <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">What is verified</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
                {project.evidence.status}
              </p>
              <ul className="mt-5 grid gap-3 md:grid-cols-3">
                {project.evidence.details.map((detail) => (
                  <li key={detail} className="border-t border-border pt-4 text-sm leading-6 text-muted-foreground">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {related.length > 0 && (
          <section className="border-t border-border px-5 py-16 sm:px-8 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <h2 className="text-2xl leading-tight sm:text-3xl">Related projects</h2>
              <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2">
                {related.map((item) => (
                  <ProjectCard key={item.slug} project={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default CaseStudyDetailPage;
