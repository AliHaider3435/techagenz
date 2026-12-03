import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Stethoscope,
  Scale,
  GraduationCap,
  ShoppingBag,
  Briefcase,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import BouncyButton from "@/components/BouncyButton";

const industriesSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Industries We Serve — Tech Agenz",
  url: "https://techagenz.com/industries",
  description:
    "Custom software development, AI automation, and WhatsApp AI agents tailored for Healthcare, Legal, Education, E-commerce, Professional Services, and Startups & SMEs.",
  provider: {
    "@type": "ProfessionalService",
    name: "Tech Agenz",
    url: "https://techagenz.com",
  },
};

interface IndustryItem {
  id: string;
  icon: typeof Stethoscope;
  tag: string;
  title: string;
  challenge: string;
  solution: string;
  capabilities: string[];
  stack: string[];
  caseStudyLink?: {
    label: string;
    slug: string;
  };
}

const industries: IndustryItem[] = [
  {
    id: "healthcare",
    icon: Stethoscope,
    tag: "Healthcare & Clinics",
    title: "Patient Scheduling, Clinic Portals & WhatsApp Care",
    challenge:
      "Clinic teams may need to coordinate appointment requests, patient intake, and follow-up across different tools.",
    solution:
      "Software can connect appointment requests, intake forms, and configured WhatsApp notifications.",
    capabilities: [
      "Appointment requests with schedule availability checks",
      "WhatsApp reminders and configured replies to common questions",
      "Digital patient intake and consultation history",
      "Schedule coordination for multiple clinicians or locations",
    ],
    stack: ["React 19", "TypeScript", "WhatsApp Cloud API", "PostgreSQL", "n8n"],
    caseStudyLink: {
      label: "View Dr. Iqbal Kharal Case Study",
      slug: "dr-iqbal-kharal",
    },
  },
  {
    id: "legal",
    icon: Scale,
    tag: "Legal & Law Chambers",
    title: "Structured Case Intake & Advocate Consultation Portals",
    challenge:
      "Law chambers may handle new inquiries, consultation scheduling, and document intake across separate channels.",
    solution:
      "A legal practice portal can organize service information, structured intake, and consultation requests.",
    capabilities: [
      "Structured intake forms capturing jurisdiction and case facts upfront",
      "Consultation requests coordinated with availability",
      "Practice-area directories and professional profiles",
      "Document intake with access rules agreed for the project",
    ],
    stack: ["React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Cloudflare"],
    caseStudyLink: {
      label: "View Garwan Law Chamber Case Study",
      slug: "garwan-law-chamber",
    },
  },
  {
    id: "education",
    icon: GraduationCap,
    tag: "Education & Training",
    title: "Admissions Automation, Student Portals & Academic ERP",
    challenge:
      "Education teams may need to coordinate admissions, fee tracking, student records, and inquiries.",
    solution:
      "Student portals and ERPNext modules can support admissions, academic, and finance workflows.",
    capabilities: [
      "Admissions information and inquiry workflows",
      "Application intake, document collection, and status updates",
      "Fee management, attendance, and academic reporting",
      "Learning portals and faculty administration dashboards",
    ],
    stack: ["ERPNext", "Python", "TypeScript", "WhatsApp Cloud API", "n8n"],
  },
  {
    id: "ecommerce",
    icon: ShoppingBag,
    tag: "E-commerce & Retail",
    title: "High-Conversion Storefronts, Order Automation & Inventory Sync",
    challenge:
      "Retail teams may need to coordinate product catalogs, inventory, order updates, and customer inquiries.",
    solution:
      "Storefronts and integrations can connect ordering, inventory, and configured customer notifications.",
    capabilities: [
      "Custom storefronts designed around mobile shopping",
      "WhatsApp order confirmations and delivery updates",
      "Inventory and accounting system integrations",
      "Integrations with selected payment gateways, couriers, and marketplaces",
    ],
    stack: ["React", "Node.js", "ERPNext", "n8n", "WhatsApp Cloud API"],
  },
  {
    id: "professional-services",
    icon: Briefcase,
    tag: "Professional Services",
    title: "CRM Pipelines, Client Portals & Workflow Automation",
    challenge:
      "Professional service teams often coordinate client and project information across several tools.",
    solution:
      "Integrations and client portals can connect selected systems and reduce repeated data entry.",
    capabilities: [
      "Lead intake and CRM pipeline routing",
      "Client onboarding portals connected to contract and invoicing workflows",
      "Knowledge-base assistants for internal teams",
      "Dashboards for selected finance and delivery information",
    ],
    stack: ["n8n", "TypeScript", "Node.js", "FastAPI", "PostgreSQL"],
  },
  {
    id: "startups-smes",
    icon: Rocket,
    tag: "Startups & SMEs",
    title: "MVP Engineering, SaaS Architecture & AI Integration",
    challenge:
      "Startups and SMEs need to validate product ideas while making practical choices about scope, architecture, and operating costs.",
    solution:
      "Product engineering can cover SaaS platforms, multi-tenant web applications, and AI features based on the product requirements.",
    capabilities: [
      "MVP scoping and full-stack engineering",
      "Multi-tenant SaaS architecture with authentication and access controls",
      "AI agents, RAG pipelines, and LLM workflow integrations",
      "Deployment planning for AWS, Cloudflare, or selected infrastructure",
    ],
    stack: ["TanStack Start", "React 19", "Node.js", "Python", "Cloudflare / AWS"],
  },
];

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve — Tech Agenz | Custom Software & AI Automation" },
      {
        name: "description",
        content:
          "Discover how Tech Agenz builds custom software, AI automation, and WhatsApp AI agents for Healthcare, Legal, Education, E-commerce, Professional Services, and Startups.",
      },
      {
        name: "keywords",
        content:
          "Healthcare Software Development, Legal Tech Portals, E-commerce Automation, SaaS Development Company, Business Process Automation, AI Solutions for Business",
      },
      { property: "og:title", content: "Industries We Serve — Tech Agenz" },
      {
        property: "og:description",
        content:
          "Tailored custom software, AI workflows, and WhatsApp automation for Healthcare, Legal, Education, E-commerce, Professional Services, and Startups.",
      },
      { property: "og:url", content: "https://techagenz.com/industries" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      {
        property: "og:image:alt",
        content: "Tech Agenz — Industry-Specific Software & AI Automation Solutions",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Industries We Serve — Tech Agenz" },
      {
        name: "twitter:description",
        content:
          "Custom software, AI automation, and WhatsApp workflows for healthcare, legal, education, retail, and professional services.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      {
        name: "twitter:image:alt",
        content: "Tech Agenz — Industry-Specific Software & AI Automation Solutions",
      },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/industries" }],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industriesSchema) }}
      />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-6 flex justify-center">
              <Breadcrumbs items={[{ label: "Industries" }]} />
            </div>

            <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
              Software shaped for your industry
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Software projects need to fit an organization’s workflows, users, and requirements. We
              discuss custom software, automation, and integrations around those needs.
            </p>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="relative py-10">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 lg:grid-cols-2">
              {industries.map((ind) => {
                const Icon = ind.icon;
                return (
                  <article
                    key={ind.id}
                    id={ind.id}
                    className="scroll-mt-24 flex flex-col justify-between border-t border-border py-8"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{ind.tag}</span>
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                        {ind.title}
                      </h2>

                      <div className="mt-5 grid gap-5 text-sm leading-relaxed sm:grid-cols-2">
                        <div>
                          <h3 className="font-medium">The challenge</h3>
                          <p className="mt-2 text-muted-foreground">{ind.challenge}</p>
                        </div>
                        <div>
                          <h3 className="font-medium">How we can help</h3>
                          <p className="mt-2 text-muted-foreground">{ind.solution}</p>
                        </div>
                      </div>

                      <ul className="mt-6 space-y-2.5" role="list">
                        {ind.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5 text-sm">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                            <span className="text-foreground/90">{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-border/50 pt-6">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Technology: </span>
                        {ind.stack.join(", ")}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          to="/contact"
                          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                          Discuss your project{" "}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {ind.caseStudyLink && (
                          <Link
                            to="/work/$slug"
                            params={{ slug: ind.caseStudyLink.slug }}
                            className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                          >
                            {ind.caseStudyLink.label}{" "}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* International Delivery Banner */}
        <section className="border-t border-border px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Based in Pakistan</p>
              <h2 className="mt-3 max-w-2xl text-3xl leading-tight sm:text-4xl">
                Discuss how we can work together
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                Project requirements, collaboration hours, and delivery arrangements are discussed
                during discovery.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <BouncyButton
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
              >
                Discuss a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </BouncyButton>
              <Link
                to="/services"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Explore services <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
