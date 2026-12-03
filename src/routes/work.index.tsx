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
      { title: "Portfolio & Case Studies — Tech Agenz | Software Projects" },
      {
        name: "description",
        content:
          "Explore software projects by Tech Agenz, including patient scheduling, legal practice portals, and consultation workflows built for businesses in Pakistan.",
      },
      {
        name: "keywords",
        content:
          "Software House in Pakistan Portfolio, Clinic Management Software, Doctor Appointment Booking System, Legal Tech Portal, Custom Software Development Case Studies",
      },
      { property: "og:title", content: "Portfolio & Case Studies — Tech Agenz" },
      {
        property: "og:description",
        content:
          "Explore patient scheduling, legal intake, and consultation workflow projects by Tech Agenz.",
      },
      { property: "og:url", content: "https://techagenz.com/work" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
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
          <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index === 0} />
            ))}
          </div>
        </section>

        <section className="border-t border-border px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Have a similar challenge?</p>
              <h2 className="mt-3 max-w-2xl text-3xl leading-tight sm:text-4xl">
                Let’s talk about the work behind it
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
