import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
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
      name: "Custom Software Development",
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
          name: "How can WhatsApp automation help a clinic or business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can link WhatsApp to selected business tasks. This can include appointment requests, booking details, and replies to common questions.",
          },
        },
        {
          "@type": "Question",
          name: "Why choose ERPNext instead of SAP or Oracle?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ERPNext is open-source software with accounting, stock, purchasing, and HR features. Setup, hosting, support, and custom work depend on each project.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a software project take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timing depends on the work, connected systems, and review steps. We discuss a plan and estimate after learning what you need.",
          },
        },
        {
          "@type": "Question",
          name: "Can an AI chatbot use our private business documents?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A chatbot can search documents you approve. We plan tests, show source links, and set a clear response for questions it cannot answer.",
          },
        },
        {
          "@type": "Question",
          name: "Can you maintain the software after launch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can discuss support as part of the project. This includes the systems, response times, and work needed after launch.",
          },
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/services")({
  head: ({ matches }) => ({
    meta: [
      { title: "Software & AI Services | Tech Agenz" },
      {
        name: "description",
        content:
          "Custom software, AI chatbots, WhatsApp automation, and ERPNext services for business workflows.",
      },
      {
        property: "og:title",
        content: "Software & AI Services | Tech Agenz",
      },
      {
        property: "og:description",
        content:
          "Custom software, AI chatbots, WhatsApp automation, and ERPNext services for business workflows.",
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
        content: "Software & AI Services | Tech Agenz",
      },
      {
        name: "twitter:description",
        content:
          "Custom software, AI chatbots, WhatsApp automation, and ERPNext services for business workflows.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      {
        name: "twitter:image:alt",
        content: "Tech Agenz — AI Automation & Custom Software Development",
      },
    ],
    links: (matches as Array<{ routeId: string }>).some(
      (match) => match.routeId === "/services/$slug",
    )
      ? []
      : [{ rel: "canonical", href: "https://techagenz.com/services" }],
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
    title: "Plan the system",
    desc: "We learn how your team works, set goals, and plan the main parts of the system.",
  },
  {
    title: "Make a prototype",
    desc: "We can build a small model so you can test the flow and share feedback.",
  },
  {
    title: "Build and test",
    desc: "We build the agreed features and test common cases, errors, and security needs.",
  },
  {
    title: "Launch and support",
    desc: "We prepare the launch and agree on the support your project needs.",
  },
];

const faqs = [
  {
    q: "How can WhatsApp automation help a clinic or business?",
    a: "We can link WhatsApp to selected business tasks. This can include appointment requests, booking details, and replies to common questions.",
  },
  {
    q: "Why choose ERPNext instead of SAP or Oracle?",
    a: "ERPNext is open-source software with accounting, stock, purchasing, and HR features. Setup, hosting, support, and custom work depend on each project.",
  },
  {
    q: "How long does a software project take?",
    a: "Timing depends on the work, connected systems, and review steps. We discuss a plan and estimate after learning what you need.",
  },
  {
    q: "Can an AI chatbot use our private business documents?",
    a: "A chatbot can search documents you approve. We plan tests, show source links, and set a clear response for questions it cannot answer.",
  },
  {
    q: "Can you maintain the software after launch?",
    a: "We can discuss support as part of the project. This includes the systems, response times, and work needed after launch.",
  },
];

function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  if (pathname !== "/services") {
    return <Outlet />;
  }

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
                        <span className="font-medium text-foreground">Example tools: </span>
                        {service.techStack.slice(0, 3).join(", ")}
                      </p>

                      <div className="mt-8">
                        <Link
                          to="/contact"
                          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                          Discuss {service.tag} <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link
                          to="/services/$slug"
                          params={{ slug: service.id }}
                          className="ml-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand"
                        >
                          Learn more <ArrowUpRight className="h-4 w-4" />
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
                          title={service.title}
                          width={900}
                          height={700}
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
