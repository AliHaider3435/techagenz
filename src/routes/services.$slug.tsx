import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { serviceDetails } from "@/content";

const seoBySlug: Record<
  string,
  { title: string; description: string; keyword: string; pricing: string }
> = {
  "business-automation": {
    title: "AI Automation Agency | Tech Agenz",
    description:
      "Automate approved business workflows with AI, integrations, and custom software. Review scope, pricing, process, and case-study support.",
    keyword: "AI automation agency",
    pricing: "USD 3,000 - 25,000",
  },
  "whatsapp-automation": {
    title: "WhatsApp Business Automation Services | Tech Agenz",
    description:
      "Automate WhatsApp appointments, reminders, lead routing, and customer updates with secure workflows and measurable business outcomes.",
    keyword: "WhatsApp business automation",
    pricing: "USD 2,500 - 18,000",
  },
  "ai-chatbots": {
    title: "RAG AI Chatbot Development Services | Tech Agenz",
    description:
      "Build an approved-source RAG chatbot for customer service and internal knowledge with testing, citations, and human handoff.",
    keyword: "AI chatbot development services",
    pricing: "USD 5,000 - 35,000",
  },
  "custom-software": {
    title: "Custom Software Development Company | Tech Agenz",
    description:
      "Plan and build custom software for your team, customers, and connected systems, from discovery and MVP through launch.",
    keyword: "custom software development company",
    pricing: "USD 8,000 - 60,000",
  },
  "web-dev": {
    title: "Custom Web Development Services | Tech Agenz",
    description:
      "Build fast, accessible business web applications and portals with clear UX, integrations, testing, and ongoing support.",
    keyword: "custom web application development",
    pricing: "USD 5,000 - 40,000",
  },
  erpnext: {
    title: "ERPNext Implementation Services | Tech Agenz",
    description:
      "Implement ERPNext for accounting, inventory, purchasing, sales, and operations with process mapping, migration, training, and support.",
    keyword: "ERPNext implementation services",
    pricing: "USD 4,000 - 50,000",
  },
};

const faqs = [
  {
    question: "How do you estimate the project timeline?",
    answer:
      "We confirm the process, integrations, data, roles, testing, and approval stages before setting a milestone plan.",
  },
  {
    question: "Can the project start with a small discovery phase?",
    answer:
      "Yes. A discovery sprint can document requirements, risks, technical decisions, acceptance criteria, and a realistic delivery estimate.",
  },
  {
    question: "Do you provide post-launch support?",
    answer:
      "Support scopes can include monitoring, fixes, training, backlog work, and improvements agreed before launch.",
  },
  {
    question: "Can you integrate the solution with our existing systems?",
    answer:
      "Yes, subject to available APIs or database access. We document permissions, data ownership, retry behavior, and failure handling.",
  },
  {
    question: "How is pricing determined?",
    answer:
      "The estimate depends on process complexity, integrations, custom UI, data migration, testing, security, and support needs.",
  },
];

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = serviceDetails.find((item) => item.id === params.slug);
    if (!service) throw notFound();
    return { serviceId: service.id };
  },
  head: ({ loaderData, params }) => {
    const service = serviceDetails.find((item) => item.id === loaderData?.serviceId);
    if (!service) return { meta: [{ title: "Service Not Found | Tech Agenz" }] };
    const seo = seoBySlug[params.slug];
    const url = `https://techagenz.com/services/${params.slug}`;
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    };
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: seo.description,
      provider: {
        "@type": "ProfessionalService",
        name: "Tech Agenz",
        url: "https://techagenz.com",
        areaServed: "Worldwide",
      },
      areaServed: "Worldwide",
      url,
    };
    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { property: "og:title", content: seo.title },
        { property: "og:description", content: seo.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(serviceSchema) },
        { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      ],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { serviceId } = Route.useLoaderData();
  const slug = Route.useParams({ select: (params) => params.slug });
  const service = serviceDetails.find((item) => item.id === serviceId);
  const seo = seoBySlug[slug];
  if (!service || !seo) throw notFound();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <WhatsAppButton />
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <section className="px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
          <div className="mx-auto max-w-5xl">
            <Breadcrumbs
              items={[
                { label: "Services", to: "/services" },
                { label: service.title, to: `/services/${slug}` },
              ]}
            />
            <p className="mt-8 text-sm font-medium text-brand">{service.tag}</p>
            <h1 className="mt-4 max-w-4xl text-4xl leading-tight sm:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{service.lead}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
              >
                Discuss this service <ArrowUpRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center rounded-md border border-border px-5 text-sm text-muted-foreground">
                Typical range: {seo.pricing}
              </span>
            </div>
          </div>
        </section>

        <section className="border-y border-border px-5 py-16 sm:px-8">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">What this service solves</h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Teams usually need this service when a shared process has too many manual steps,
                unclear ownership, disconnected tools, or delayed information. We begin with the
                real operating workflow, not only the software feature list.
              </p>
              <p className="mt-4 leading-7 text-muted-foreground">
                The result is a practical system that shows who owns each step, what information is
                required, and how success will be checked.
              </p>
            </div>
            <ul className="space-y-4">
              {service.capabilities.map((item) => (
                <li key={item} className="flex gap-3 border-b border-border pb-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold">Delivery process</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                ["Discover", "Map goals, users, constraints, integrations, data, and acceptance criteria."],
                ["Define", "Confirm scope, milestones, roles, security, migration needs, and the delivery estimate."],
                ["Build", "Implement in reviewable increments and test key workflows, permissions, and failure cases."],
                ["Launch", "Prepare data, training, monitoring, documentation, and agreed support procedures."],
              ].map(([title, copy], index) => (
                <div key={title} className="rounded-lg border border-border p-6">
                  <p className="text-xs font-semibold text-brand">0{index + 1}</p>
                  <h3 className="mt-3 text-xl font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border px-5 py-16 sm:px-8">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">Typical investment</h2>
              <p className="mt-4 text-2xl font-semibold text-brand">{seo.pricing}</p>
              <p className="mt-4 leading-7 text-muted-foreground">
                The final estimate depends on process count, integrations, data quality, UX, testing,
                security, hosting, and support. We provide a written scope before fixed work begins.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Technology</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.techStack.map((item) => (
                  <span key={item} className="rounded-full border border-border px-3 py-1.5 text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold">Frequently asked questions</h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {faqs.map((faq) => (
                <details key={faq.question} className="py-5">
                  <summary className="cursor-pointer font-semibold">{faq.question}</summary>
                  <p className="mt-3 leading-7 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-5xl rounded-xl border border-border p-8 text-center">
            <h2 className="text-3xl font-bold">Plan the right scope before you build</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Share your process, target users, integrations, and measurable goal. We will confirm
              the safest next step.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
