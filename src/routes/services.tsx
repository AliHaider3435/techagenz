import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/WhatsAppButton";
import { serviceDetails as serviceList } from "@/content";

const servicesFaqSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "WhatsApp Automation for Business",
      provider: {
        "@type": "LocalBusiness",
        name: "Tech Agenz",
        url: "https://techagenz.com",
      },
      serviceType: "Business Process Automation",
      description:
        "WhatsApp workflows for appointment requests, patient confirmations, order updates, and lead inquiries using the official Meta Cloud API.",
    },
    {
      "@type": "Service",
      name: "ERPNext Implementation & Customization",
      provider: {
        "@type": "LocalBusiness",
        name: "Tech Agenz",
        url: "https://techagenz.com",
      },
      serviceType: "Enterprise Resource Planning",
      description:
        "ERPNext implementation and customization for accounting, inventory, supply chain, and Frappe applications.",
    },
    {
      "@type": "Service",
      name: "Custom Software Development in Pakistan",
      provider: {
        "@type": "LocalBusiness",
        name: "Tech Agenz",
        url: "https://techagenz.com",
      },
      serviceType: "Custom Software Engineering",
      description:
        "Bespoke web platforms, clinic management systems, legal portals, and executive management dashboards built on React 19, TypeScript, and modern backend architectures.",
    },
    {
      "@type": "Service",
      name: "AI Chatbot Development & RAG Architecture",
      provider: {
        "@type": "LocalBusiness",
        name: "Tech Agenz",
        url: "https://techagenz.com",
      },
      serviceType: "Artificial Intelligence Development",
      description:
        "Conversational agents, knowledge-base retrieval-augmented generation (RAG), and workflow automation designed around business requirements.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does WhatsApp Automation work for clinics and businesses in Pakistan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tech Agenz can connect a business workflow to the WhatsApp Cloud API for appointment requests, booking details, and configured replies to common inquiries.",
          },
        },
        {
          "@type": "Question",
          name: "Why should companies choose ERPNext over proprietary systems like SAP or Oracle?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ERPNext is open-source software that includes accounting, inventory, procurement, and HR features. Implementation, hosting, support, and custom development needs depend on each project.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a custom software development project take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timelines depend on the project scope, integrations, and review process. We discuss milestones and an estimate after understanding the requirements.",
          },
        },
        {
          "@type": "Question",
          name: "Can Tech Agenz build AI chatbots that strictly use our private business documents?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Retrieval-Augmented Generation systems can retrieve from approved documents. Their design should include evaluation, clear source references, and a way to handle questions the system cannot answer.",
          },
        },
        {
          "@type": "Question",
          name: "Does Tech Agenz provide ongoing maintenance and dedicated engineering support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Support and maintenance can be discussed as part of the project scope, including the systems, response process, and ongoing work required.",
          },
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Tech Agenz | AI Automation & Custom Software House in Pakistan" },
      {
        name: "description",
        content:
          "Explore Tech Agenz services: WhatsApp automation, ERPNext implementation, custom software development in Pakistan, AI chatbot development, and web application development.",
      },
      {
        property: "og:title",
        content: "Services — Tech Agenz | AI Automation & Custom Software House",
      },
      {
        property: "og:description",
        content:
          "Explore Tech Agenz services: WhatsApp automation, ERPNext implementation, custom software development in Pakistan, AI chatbot development, and web application development.",
      },
      { property: "og:url", content: "https://techagenz.com/services" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Tech Agenz — AI Automation & Custom Software Development",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Services — Tech Agenz | AI Automation & Custom Software House",
      },
      {
        name: "twitter:description",
        content:
          "WhatsApp Automation, ERPNext Implementation, Custom Software Development, and AI Chatbots from Tech Agenz in Pakistan.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      {
        name: "twitter:image:alt",
        content: "Tech Agenz — AI Automation & Custom Software Development",
      },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(servicesFaqSchema),
      },
    ],
  }),
  component: ServicesPage,
});

const processSteps = [
  {
    title: "Discovery & System Architecture",
    desc: "We map your workflow, requirements, data flow, and infrastructure needs.",
  },
  {
    title: "Prototyping",
    desc: "We can create a prototype to explore feasibility, model behavior, and user interaction.",
  },
  {
    title: "Implementation and testing",
    desc: "We implement the agreed solution, with attention to edge cases, security requirements, and error handling.",
  },
  {
    title: "Deployment and support",
    desc: "We plan deployment and ongoing maintenance around the selected infrastructure and project scope.",
  },
];

const faqs = [
  {
    q: "How does WhatsApp Automation work for clinics and businesses in Pakistan?",
    a: "Tech Agenz can connect a business workflow to the WhatsApp Cloud API for appointment requests, booking details, and configured replies to common inquiries.",
  },
  {
    q: "Why should companies choose ERPNext over proprietary systems like SAP or Oracle?",
    a: "ERPNext is open-source software that includes accounting, inventory, procurement, and HR features. Implementation, hosting, support, and custom development needs depend on each project.",
  },
  {
    q: "How long does a custom software development project take?",
    a: "Timelines depend on the project scope, integrations, and review process. We discuss milestones and an estimate after understanding the requirements.",
  },
  {
    q: "Can Tech Agenz build AI chatbots that strictly use our private business documents?",
    a: "Retrieval-Augmented Generation systems can retrieve from approved documents. Their design should include evaluation, clear source references, and a way to handle questions the system cannot answer.",
  },
  {
    q: "Does Tech Agenz provide ongoing maintenance and dedicated engineering support?",
    a: "Support and maintenance can be discussed as part of the project scope, including the systems, response process, and ongoing work required.",
  },
];

function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-5xl text-center">
            <Breadcrumbs
              items={[{ label: "Services", to: "/services" }]}
              className="mb-6 justify-center"
            />
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl leading-tight sm:text-5xl">
              Custom software and automation for business operations
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Explore custom software, WhatsApp automation, ERPNext implementation, and AI
              applications shaped around the way your business works.
            </p>
          </div>
        </section>

        {/* Services Breakdown */}
        <section className="relative py-12">
          <div className="mx-auto max-w-7xl px-6">
            <div className="space-y-12">
              {serviceList.map((service, index) => {
                const Icon = service.icon;
                const isEven = index % 2 === 0;

                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className={`scroll-mt-24 grid items-center gap-8 border-t border-border py-10 lg:grid-cols-2 lg:gap-16 ${
                      isEven ? "" : "lg:grid-flow-dense"
                    }`}
                  >
                    {/* Text Details */}
                    <div className={isEven ? "" : "lg:col-start-2"}>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{service.tag}</span>
                      </div>
                      <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl lg:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-muted-foreground">{service.lead}</p>

                      <div className="mt-6 space-y-3">
                        {service.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-sm">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                            <span className="text-foreground/90">{cap}</span>
                          </div>
                        ))}
                      </div>

                      <p className="mt-6 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Technology: </span>
                        {service.techStack.join(", ")}
                      </p>

                      <div className="mt-8">
                        <Link
                          to="/contact"
                          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                          Discuss {service.tag} <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    {/* Visual Image */}
                    <div className={isEven ? "" : "lg:col-start-1"}>
                      <div className="overflow-hidden rounded-xl border border-border bg-muted">
                        <img
                          src={service.img}
                          srcSet={`${service.cardImg} 480w, ${service.img} ${service.imgWidth}w`}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          alt={service.title}
                          loading="lazy"
                          className="h-72 w-full object-cover sm:h-80"
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Engineering Process */}
        <section className="relative py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium text-muted-foreground">How we build</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                From concept to delivery
              </h2>
              <p className="mt-4 text-muted-foreground">
                We agree on reviewable milestones and clear handoffs as part of the project scope.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <div key={step.title} className="border-t border-border py-5">
                  <div>
                    <h3 className="font-display text-lg font-medium">{step.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions (FAQ) */}
        <section className="relative py-20 border-t border-border/60">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center">
              <h2 className="font-display text-3xl sm:text-5xl">Common questions</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
                Answers about WhatsApp automation, ERPNext, custom software, and AI applications.
              </p>
            </div>

            <div className="mt-12">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={index} className="border-t border-border">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base font-medium text-foreground sm:text-lg">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="pb-5 text-sm leading-6 text-muted-foreground"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative py-20">
          <div className="mx-auto max-w-5xl border-t border-border px-5 py-10 text-center sm:px-8 sm:py-16">
            <h2 className="text-3xl sm:text-5xl">Have a technical challenge in mind?</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Share what you are trying to solve and discuss the project scope with our team.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start a project <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-5 text-sm hover:bg-muted"
              >
                View our work
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default ServicesPage;
