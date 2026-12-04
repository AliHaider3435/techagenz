import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import ProjectCard from "@/components/ProjectCard";
import { filterProjectsByCategory, projectCategories, projects } from "@/content";

export const Route = createFileRoute("/work/")({
  loader: () => ({ projects }),
  head: () => ({
    meta: [
      { title: "Software Projects & Case Studies | Tech Agenz" },
      {
        name: "description",
        content:
          "See Tech Agenz case studies for patient scheduling, legal intake, and business workflow systems.",
      },
      {
        name: "keywords",
        content:
          "Software House in Pakistan Portfolio, Clinic Management Software, Doctor Appointment Booking System, Legal Tech Portal, Custom Software Development Case Studies",
      },
      { property: "og:title", content: "Software Projects & Case Studies | Tech Agenz" },
      {
        property: "og:description",
        content:
          "Case studies for patient scheduling, legal intake, and business workflow systems.",
      },
      { property: "og:url", content: "https://techagenz.com/work" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Software Projects & Case Studies | Tech Agenz",
      },
      {
        name: "twitter:description",
        content:
          "See case studies for patient scheduling, legal intake, and business workflow systems built by Tech Agenz.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/work" }],
  }),
  component: WorkPortfolioPage,
});

function WorkPortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const { projects: allProjects } = Route.useLoaderData();
  const filteredProjects = filterProjectsByCategory(allProjects, activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-7xl">
            <Breadcrumbs items={[{ label: "Portfolio", to: "/work" }]} className="mb-8" />
            <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Selected work</p>
                <h1 className="mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl">
                  Software projects built around real workflows
                </h1>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                Explore examples of patient scheduling, legal intake, and consultation systems
                shaped around the people who use them.
              </p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-8 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter case studies">
              {projectCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-10 rounded-md border px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 border-t border-border pt-6">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Case studies</h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
                These examples show how software can support daily work. They cover clinic
                scheduling and patient updates, plus legal inquiries and consultation workflows.
                Open a case study to see the problem, the system built to address it, and its key
                features. Each project has different needs, so these examples are not
                one-size-fits-all solutions.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} priority={index === 0} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Have a similar challenge?</p>
              <h2 className="mt-3 max-w-2xl text-3xl leading-tight sm:text-4xl">
                Discuss a project like these
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-11 w-fit items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Discuss a project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default WorkPortfolioPage;
