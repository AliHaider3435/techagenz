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
    title: "Clinic bookings, patient forms, and WhatsApp updates",
    challenge: "Clinics may manage bookings, patient forms, and follow-up in separate tools.",
    solution: "One system can link booking requests, patient forms, and agreed WhatsApp notices.",
    capabilities: [
      "Booking requests that check open times",
      "WhatsApp reminders and replies to common questions",
      "Patient forms and visit history",
      "Schedules for more than one doctor or clinic",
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
    title: "Client forms and meeting requests for law firms",
    challenge:
      "Law firms may receive inquiries, meeting requests, and files through separate channels.",
    solution:
      "One site can share service details, collect inquiries, and help staff plan meetings.",
    capabilities: [
      "Forms for case and location details",
      "Meeting requests based on open times",
      "Practice areas and lawyer profiles",
      "Document forms with access rules set for the project",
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
    title: "Admissions, student portals, and school systems",
    challenge:
      "Schools may manage applications, fees, student records, and questions in different tools.",
    solution: "A student portal or ERPNext can help manage admissions, school work, and fees.",
    capabilities: [
      "Admission details and inquiry forms",
      "Applications, documents, and status updates",
      "Fees, attendance, and school reports",
      "Learning sites and staff tools",
    ],
    stack: ["ERPNext", "Python", "TypeScript", "WhatsApp Cloud API", "n8n"],
  },
  {
    id: "ecommerce",
    icon: ShoppingBag,
    tag: "E-commerce & Retail",
    title: "Online stores, orders, and stock updates",
    challenge:
      "Retail teams may manage products, stock, orders, and customer questions in separate tools.",
    solution: "A store and its links to other tools can share order and stock updates.",
    capabilities: [
      "Online stores made for phone shopping",
      "WhatsApp order and delivery notices",
      "Links to stock and accounting tools",
      "Links to selected payment, courier, and marketplace services",
    ],
    stack: ["React", "Node.js", "ERPNext", "n8n", "WhatsApp Cloud API"],
  },
  {
    id: "professional-services",
    icon: Briefcase,
    tag: "Professional Services",
    title: "Client portals, CRM tools, and team workflows",
    challenge: "Service teams may keep client and project details in several tools.",
    solution: "A client portal can link selected tools and reduce repeated data entry.",
    capabilities: [
      "New client forms and CRM updates",
      "Client setup linked to contracts and invoices",
      "Assistants that search approved team guides",
      "Reports on finance and project work",
    ],
    stack: ["n8n", "TypeScript", "Node.js", "FastAPI", "PostgreSQL"],
  },
  {
    id: "startups-smes",
    icon: Rocket,
    tag: "Startups & SMEs",
    title: "Product planning, SaaS tools, and AI features",
    challenge: "Startups and small firms need to test ideas and plan the work, tools, and costs.",
    solution: "A product team can plan a first release, a web app, or AI features to fit the idea.",
    capabilities: [
      "Plan and build a small first version",
      "Web apps with separate customer accounts and access rules",
      "AI tools that search approved files and follow set rules",
      "Plan a launch on AWS, Cloudflare, or another platform",
    ],
    stack: ["TanStack Start", "React 19", "Node.js", "Python", "Cloudflare / AWS"],
  },
];

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Tech Agenz" },
      {
        name: "description",
        content:
          "Explore software and automation for healthcare, legal, education, retail, professional services, and startups.",
      },
      {
        name: "keywords",
        content:
          "Healthcare Software Development, Legal Tech Portals, E-commerce Automation, SaaS Development Company, Business Process Automation, AI Solutions for Business",
      },
      { property: "og:title", content: "Industries We Serve | Tech Agenz" },
      {
        property: "og:description",
        content:
          "Custom software and automation for healthcare, legal, education, retail, and service businesses.",
      },
      { property: "og:url", content: "https://techagenz.com/industries" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      {
        property: "og:image:alt",
        content: "Tech Agenz — Industry-Specific Software & AI Automation Solutions",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Industries We Serve | Tech Agenz" },
      {
        name: "twitter:description",
        content:
          "Software and automation for healthcare, legal, education, retail, and service businesses.",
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
              Software should fit the people and tasks it serves. We discuss apps, automation, and
              links between tools based on your needs.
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
                        <span className="font-medium text-foreground">Tools used: </span>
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
                We agree on the work, meeting times, and delivery plan before a project starts.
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
