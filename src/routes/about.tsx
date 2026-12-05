import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Zap, Target, Users, ArrowUpRight, Globe } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BouncyButton from "@/components/BouncyButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/WhatsAppButton";
import TeamSection from "@/components/TeamSection";
import workDev from "@/assets/work-dev.webp";
import { teamMembers } from "@/content";

export const Route = createFileRoute("/about")({
  loader: () => ({ team: teamMembers }),
  head: () => ({
    meta: [
      { title: "About Tech Agenz | Software Team in Pakistan" },
      {
        name: "description",
        content:
          "Meet the Pakistan-based team building custom software, automation, and AI tools for business workflows.",
      },
      {
        name: "keywords",
        content:
          "Software House in Pakistan, AI Software House, Pakistan Software Company, Custom Software Development Pakistan, Offshore Development Pakistan, ERPNext Partner, WhatsApp Automation",
      },
      { property: "og:title", content: "About Tech Agenz | Software Team in Pakistan" },
      {
        property: "og:description",
        content: "Meet the team behind Tech Agenz software and automation projects.",
      },
      { property: "og:url", content: "https://techagenz.com/about" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Tech Agenz — AI Automation & Custom Software Development",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Tech Agenz | Software Team in Pakistan" },
      {
        name: "twitter:description",
        content:
          "Meet the Pakistan-based team building custom software and automation for businesses.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      {
        name: "twitter:image:alt",
        content: "Tech Agenz — AI Automation & Custom Software Development",
      },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/about" }],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Target,
    title: "Practical solutions",
    desc: "We learn your goals and build tools for the work that matters.",
  },
  {
    icon: Shield,
    title: "Workflow Improvement",
    desc: "We look for repeat tasks that software can handle in a clear, steady way.",
  },
  {
    icon: Zap,
    title: "Connect systems",
    desc: "We link business apps and messages so teams can share the information they need.",
  },
  {
    icon: Users,
    title: "Work with the builders",
    desc: "We keep talks clear between your team and the people building the software.",
  },
];

function AboutPage() {
  const { team } = Route.useLoaderData();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-5xl text-center">
            <Breadcrumbs
              items={[{ label: "About Us", to: "/about" }]}
              className="mb-6 justify-center"
            />
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl leading-tight sm:text-5xl">
              Software and automation for daily business work
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Tech Agenz is a software house based in Pakistan. We build custom software,
              automation, and AI applications around business requirements.
            </p>
          </div>
        </section>

        {/* Story & Philosophy */}
        <section className="relative py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                  <img
                    src={workDev}
                    alt="Illustration representing software development tools"
                    title="Software development tools"
                    width={900}
                    height={700}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Software for the way your team works
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Tech Agenz helps businesses plan and build software for their daily work. Projects
                  can include web apps, automation, links between tools, and AI features.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Based in Pakistan, Tech Agenz works with React, TypeScript, Python, ERPNext, and
                  the WhatsApp Cloud API. We choose tools and project scope to fit each job.
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Work with our team <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global & Local Reach Section */}
        <section className="relative py-16 border-t border-border/60">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-10 md:grid-cols-2 items-center">
              <div>
                <div className="text-sm font-medium text-muted-foreground">Based in Pakistan</div>
                <h2 className="font-display text-3xl font-bold sm:text-4xl mt-4">
                  Based in Pakistan
                </h2>
                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Tech Agenz works on custom software, automation, and digital product projects.
                </p>
                <p className="mt-5 text-sm text-muted-foreground">
                  We agree on the work, tools, and ways to work together before a project starts.
                </p>
              </div>

              <div className="border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-muted-foreground" />
                  <h2 className="font-display text-xl font-medium">How we work</h2>
                </div>
                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    We begin by understanding the people, processes, and systems involved in the
                    problem.
                  </p>
                  <p>
                    Project terms, including source code ownership and access, are agreed in the
                    project proposal.
                  </p>
                  <p>
                    Security and privacy requirements are discussed as part of project planning and
                    reflected in the agreed scope.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="relative py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Principles that guide us
              </h2>
              <p className="mt-4 text-muted-foreground">
                How we make project choices and work with clients.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="border-t border-border py-6">
                    <div>
                      <Icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                      <h3 className="mt-4 font-display text-lg font-medium">{v.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Leadership & Engineering Team */}
        <section className="relative py-20">
          <div className="mx-auto max-w-7xl px-6">
            <TeamSection members={team} />
          </div>
        </section>

        {/* Call to action */}
        <section className="relative py-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Ready to collaborate?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Tell us what you want to improve. We can talk through the next steps.
            </p>
            <div className="mt-8 flex justify-center">
              <BouncyButton
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
              >
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </BouncyButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default AboutPage;
