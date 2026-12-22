import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { serviceDetails } from "@/content";

const seoBySlug: Record<
  string,
  { title: string; description: string; keyword: string }
> = {
  "software-discovery": {
    title: "Software Discovery Phase Services | Tech Agenz",
    description:
      "Plan your software before you build. Tech Agenz maps workflows, requirements, risks and scope in a focused discovery phase. Talk to our team.",
    keyword: "software product discovery services",
  },
  "business-automation": {
    title: "AI Automation Agency | Tech Agenz",
    description:
      "Automate approved business workflows with AI, integrations, and custom software. Review scope, process, and implementation support.",
    keyword: "AI automation agency",
  },
  "whatsapp-automation": {
    title: "WhatsApp Business Automation Services | Tech Agenz",
    description:
      "Automate WhatsApp appointments, reminders, lead routing, and customer updates with secure workflows and measurable business outcomes.",
    keyword: "WhatsApp business automation",
  },
  "ai-chatbots": {
    title: "RAG AI Chatbot Development Services | Tech Agenz",
    description:
      "Build an approved-source RAG chatbot for customer service and internal knowledge with testing, citations, and human handoff.",
    keyword: "AI chatbot development services",
  },
  "custom-software": {
    title: "Custom Software Development Company | Tech Agenz",
    description:
      "Plan and build custom software for your team, customers, and connected systems, from discovery and MVP through launch.",
    keyword: "custom software development company",
  },
  "web-dev": {
    title: "Custom Web Development Services | Tech Agenz",
    description:
      "Build fast, accessible business web applications and portals with clear UX, integrations, testing, and ongoing support.",
    keyword: "custom web application development",
  },
  erpnext: {
    title: "ERPNext Implementation Services | Tech Agenz",
    description:
      "Implement ERPNext for accounting, inventory, purchasing, sales, and operations with process mapping, migration, training, and support.",
    keyword: "ERPNext implementation services",
  },
};

const faqs = [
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
    question: "What information is needed for an accurate proposal?",
    answer:
      "A useful proposal needs the target users, current process, systems in use, expected data volume, security obligations, integration details, and launch deadline.",
  },
  {
    question: "Can the implementation be delivered in phases?",
    answer:
      "Yes. We can split discovery, a pilot, core delivery, integrations, migration, testing, training, and stabilization into agreed phases.",
  },
];

const deepCopy: Record<string, { audience: string; scope: string; deliverables: string[] }> = {
  "software-discovery": {
    audience: "Businesses that have a real software problem but need to align users, workflows, requirements, integrations, delivery risk, and scope before building.",
    scope: "Map the current process and target outcome, define users and permissions, inspect data and integrations, test important assumptions, and produce an implementation plan.",
    deliverables: ["Current-state and future-state workflow maps", "Sample requirements document and acceptance criteria", "Data, integration, security, and delivery risk log", "Prioritized scope, estimate assumptions, and next-step recommendation"],
  },
  "business-automation": {
    audience: "Operations, finance, sales, healthcare, professional services, and growing teams that have repeat work across several tools.",
    scope: "Map a selected process, define system boundaries and exceptions, connect approved applications, add controls, and measure the workflow after launch.",
    deliverables: ["Current-state and future-state process maps", "Automation backlog and acceptance criteria", "Integration and exception handling", "Admin documentation and team training"],
  },
  "whatsapp-automation": {
    audience: "Clinics, service businesses, retailers, law firms, and teams that need approved WhatsApp conversations and reliable follow-up.",
    scope: "Review the official WhatsApp API requirements, consent and message rules, conversation journeys, routing, handoff, logging, and escalation.",
    deliverables: ["Conversation and routing maps", "Approved-message templates", "Webhook and integration configuration", "Test plan, monitoring, and handoff procedure"],
  },
  "ai-chatbots": {
    audience: "Customer-support, knowledge-management, operations, and internal teams that need answers grounded in approved business information.",
    scope: "Define answer sources, access rules, retrieval quality, fallback behavior, citations, human escalation, prompt controls, and evaluation.",
    deliverables: ["Source and permission inventory", "RAG retrieval and evaluation set", "Chat interface and handoff", "Governance, monitoring, and maintenance guide"],
  },
  "custom-software": {
    audience: "Businesses with workflows not adequately served by packaged tools, or organizations that need several systems to work as one platform.",
    scope: "Confirm users and roles, process rules, integrations, data migration, security, accessibility, testing, deployment, and support.",
    deliverables: ["Discovery and technical specification", "UX and role flows", "Production application and APIs", "Test, deployment, migration, and support plan"],
  },
  "web-dev": {
    audience: "Teams needing a customer-facing web application, self-service portal, internal browser platform, or a modern redesign.",
    scope: "Plan the information architecture and journeys, responsive interface, integrations, performance budget, analytics, security, and content ownership.",
    deliverables: ["Responsive interface and design system", "Application pages and workflow implementation", "Integration and API work", "Accessibility, performance, and launch checks"],
  },
  erpnext: {
    audience: "Organizations that need one shared system for accounting, purchasing, sales, inventory, operations, or selected industry workflows.",
    scope: "Map the operating process, configure ERPNext modules, migrate approved data, set permissions, test workflows, train users, and plan support.",
    deliverables: ["Process and system blueprint", "ERPNext configuration and customizations", "Data migration and reconciliation", "Testing, training, documentation, and support plan"],
  },
};

const relatedBlogs: Record<string, { label: string; href: string }[]> = {
  "software-discovery": [
    { label: "Software discovery phase guide", href: "/blogs/software-discovery-phase" },
    { label: "Software RFP checklist", href: "/blogs/software-rfp-checklist" },
  ],
  "business-automation": [
    { label: "AI automation and agent workflows", href: "/blogs/autonomous-agentic-workflows-temporal" },
    { label: "Manual data entry automation", href: "/blogs/manual-data-entry-automation" },
  ],
  "whatsapp-automation": [
    { label: "WhatsApp automation for business", href: "/blogs/whatsapp-automation-for-business" },
    { label: "Missed customer follow-ups", href: "/blogs/missed-customer-follow-ups" },
  ],
  "ai-chatbots": [
    { label: "RAG chatbot development", href: "/blogs/ai-chatbot-development-rag" },
    { label: "Business AI assistant scoping", href: "/blogs/business-ai-assistant-scoping-guide" },
  ],
  "custom-software": [
    { label: "Software discovery phase", href: "/blogs/software-discovery-phase" },
    { label: "Choosing a software development partner", href: "/blogs/choose-software-development-partner" },
  ],
  "web-dev": [
    { label: "React 19 web development", href: "/blogs/react-19-web-development-pakistan" },
    { label: "Customer self-service portal", href: "/blogs/customer-self-service-portal" },
  ],
  erpnext: [
    { label: "ERPNext implementation checklist", href: "/blogs/erp-implementation-checklist-pakistan" },
    { label: "ERPNext implementation cost planning", href: "/blogs/erpnext-implementation-cost-pakistan" },
  ],
};

const exampleModules: Record<string, string[]> = {
  "software-discovery": [
    "User and role analysis",
    "Current and target workflow maps",
    "Requirements and acceptance criteria",
    "Integration and data review",
    "Prototype and delivery recommendation",
  ],
  "business-automation": [
    "Workflow mapping",
    "Approval and routing",
    "System integrations",
    "Scheduled notifications",
    "Exceptions and audit logs",
  ],
  "whatsapp-automation": [
    "Appointment booking",
    "Template messaging",
    "Lead routing",
    "Reminder workflows",
    "Human handoff",
  ],
  "ai-chatbots": [
    "Knowledge ingestion",
    "Retrieval and citations",
    "Role-based access",
    "Human escalation",
    "Answer quality evaluation",
  ],
  "custom-software": [
    "Role and permission management",
    "Core business records",
    "Dashboards and reports",
    "Workflow automation",
    "Integration APIs",
  ],
  "web-dev": [
    "Customer or staff portal",
    "Responsive application pages",
    "Search and navigation",
    "Forms and approval workflows",
    "Analytics and integrations",
  ],
  erpnext: [
    "Accounting",
    "Sales and purchasing",
    "Inventory and warehousing",
    "User roles and approvals",
    "Custom reports and integrations",
  ],
};

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    try {
      const service = serviceDetails.find((item) => item.id === params.slug);
      if (!service) {
        console.warn(`[services/${params.slug}] unknown service slug`);
        throw notFound();
      }
      return { serviceId: service.id };
    } catch (error) {
      console.error(`[services/${params.slug}] loader failed`, error);
      throw error;
    }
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
  errorComponent: () => (
    <main className="mx-auto min-h-[60vh] max-w-3xl px-5 py-32">
      <h1 className="text-3xl font-bold">Unable to load this service</h1>
      <p className="mt-4 text-muted-foreground">
        Please return to the services page or contact Tech Agenz.
      </p>
    </main>
  ),
});

function ServiceDetailPage() {
  const { serviceId } = Route.useLoaderData();
  const slug = Route.useParams({ select: (params) => params.slug });
  const service = serviceDetails.find((item) => item.id === serviceId);
  const seo = seoBySlug[slug];
  const copy = deepCopy[slug];
  const related = relatedBlogs[slug];
  const modules = exampleModules[slug];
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
            </div>
          </div>
        </section>

        {slug === "software-discovery" ? (
          <section className="border-y border-border px-5 py-16 sm:px-8">
            <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold">How long discovery takes</h2>
                <p className="mt-5 leading-7 text-muted-foreground">
                  A focused discovery phase is usually time-boxed to the decisions that affect scope,
                  cost, risk, or delivery sequence. The exact duration depends on access to users,
                  systems, existing documentation, data, and approval owners.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold">Sample requirements document</h2>
                <p className="mt-5 leading-7 text-muted-foreground">
                  The output is a written scope with confirmed needs, exclusions, assumptions,
                  acceptance criteria, integrations, data rules, risks, and a recommended next step.
                </p>
                <a
                  href="/downloads/software-discovery-scope-template.csv"
                  download
                  className="mt-6 inline-flex min-h-11 items-center rounded-md border border-border px-5 text-sm font-medium"
                >
                  Download scope template
                </a>
              </div>
            </div>
          </section>
        ) : null}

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
          <div className="mx-auto max-w-5xl space-y-8">
            <div>
              <h2 className="text-3xl font-bold">Who this service is for</h2>
              <p className="mt-5 leading-7 text-muted-foreground">{copy.audience}</p>
              <p className="mt-4 leading-7 text-muted-foreground">
                It is useful when leaders can define the outcome but need help turning it into an
                implementation plan. We start by identifying the people involved, the current
                system, information ownership, decisions that require review, and the exceptions
                that cannot be ignored.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">What is included</h2>
              <p className="mt-5 leading-7 text-muted-foreground">{copy.scope}</p>
              <p className="mt-4 leading-7 text-muted-foreground">
                The work includes a written scope, technical constraints, a delivery sequence,
                review points, ownership, testing expectations, deployment responsibilities, and a
                plan for operational support. These items are agreed before detailed build work,
                because changes discovered after implementation are usually more expensive and
                disruptive than questions addressed during discovery.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Key deliverables</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {copy.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 rounded-lg border border-border p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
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
              <h2 className="text-3xl font-bold">How we scope and price your project</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Pricing depends on the modules needed, the number of users and roles, integrations,
                data migration, testing, hosting, training, and the support level required after
                launch. The estimate is written around the work that is actually needed rather than
                a generic package.
              </p>
              <p className="mt-4 leading-7 text-muted-foreground">
                We begin with a free discovery call, then document the agreed scope by module,
                explain dependencies and assumptions, and provide a quote for each module or phase.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
              >
                Request a project estimate <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Example modules</h2>
              <ul className="mt-5 grid gap-3">
                {modules.map((item) => (
                  <li key={item} className="flex gap-3 rounded-lg border border-border p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold">Related implementation guides</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="inline-flex items-center gap-2 text-brand underline underline-offset-4"
                  >
                    {item.label} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-border px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold">Implementation considerations</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                "Requirements should identify the exact event that starts the work, the person or system responsible for it, and the information required to finish it. This prevents the implementation from automating an assumed process that differs between departments.",
                "Every integration needs documented ownership, authentication rules, available fields, rate limits, retries, and failure behavior. If the source system cannot provide an API or export, the project should agree on a supported data-transfer method before build work begins.",
                "Sensitive information must be classified before it enters a workflow. The implementation plan should state which roles can view records, how access is reviewed, how audit events are retained, and how any request is removed or corrected.",
                "Automated decisions need clear boundaries. Teams should know when a message or recommendation requires human review, what happens when confidence is low, and how an approved person can override or correct the result.",
                "Data migration is not only a bulk transfer. Source fields must be mapped, duplicates identified, historical records reconciled, and validation results reviewed by the people who understand the original records.",
                "Testing should cover normal activity, incomplete records, permission changes, service interruptions, repeated submissions, invalid input, and partial integration failures. These cases are documented as acceptance criteria rather than discovered only after launch.",
                "Training should reflect real roles and scenarios instead of a product demonstration alone. Operators need a checklist for common tasks, administrators need maintenance and recovery information, and managers need agreed success measures.",
                "Launch planning should include rollback boundaries, monitoring, support ownership, backup and restore procedures, content updates, and a stabilization period. A feature may be technically deployed while the operating process remains unresolved.",
                "Success measures should be selected during discovery. Depending on the service, these may include processing time, exception count, user adoption, data quality, response time, manual handoffs, cost per transaction, or a reduction in avoidable follow-up.",
                "Change management is part of delivery. The implementation team should communicate affected roles, decision dates, system downtime, training, policies, and the method for reporting defects or proposed improvements.",
                "Accessibility, mobile behavior, browser support, localization, and device constraints should be included in the product requirements. These choices affect both implementation effort and who can use the system successfully.",
                "After launch, owners should review operational incidents and usage patterns. Improvements should be prioritized through the same process used for the original scope, with data showing whether a change resolved a real problem.",
                "Vendor lock-in and maintainability require conscious decisions. Document dependencies, configuration, source ownership, environments, secrets, export options, and the work needed to move or rebuild selected components.",
                "The proposal should distinguish platform costs, implementation work, third-party fees, hosting, support, training, and future customization. Commercial terms, inclusions, and exclusions are confirmed and stated in the written proposal.",
                "A complete handoff should identify owners for content, integrations, credentials, renewals, backups, monitoring, and incident response. Support is more reliable when responsibilities and response expectations are written before the launch period begins.",
                "The implementation record should include architecture decisions, configuration, test evidence, known limitations, and maintenance routines. This helps future owners understand why a choice was made instead of depending on the memory of one team member.",
                "A written estimate should identify the modules in scope, the assumptions behind each module, known dependencies, review and approval points, migration work, and support boundaries. This gives stakeholders a practical basis for comparing alternatives and approving work in phases.",
                "The number of users and roles affects permissions, reporting, administration, training, support, and testing effort. We document those needs clearly instead of assuming that a system built for a few users will behave the same at a larger scale.",
                "Integration cost depends on the availability and quality of each external system, the expected transaction volume, required security controls, and how failures are handled. The scope records these dependencies so the estimate is understandable and maintainable.",
                "A support level should match operational risk. The scope can define response procedures, monitoring, scheduled maintenance, routine improvements, backup reviews, and the process for changing the system as the business evolves.",
              ].map((paragraph, index) => (
                <div key={index} className="border-t border-border pt-5">
                  <p className="text-xs font-semibold text-brand">Consideration 0{index + 1}</p>
                  <p className="mt-3 leading-7 text-muted-foreground">{paragraph}</p>
                </div>
              ))}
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
