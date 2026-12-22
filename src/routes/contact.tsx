import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, ArrowUpRight, Linkedin, Github, MapPin } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { submitEnquiry } from "@/api/send-enquiry";
import type { EnquiryEmailNotificationStatus } from "@/api/send-enquiry";

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": ["ContactPage", "ProfessionalService"],
  name: "Tech Agenz Contact & Discovery",
  url: "https://techagenz.com/contact",
  telephone: "+923394555004",
  email: "info@techagenz.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Canal Road, Near Pull Sheikh Jallu",
    addressLocality: "Layyah",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
};

const estimateServices = [
  "ERPNext Implementation",
  "WhatsApp Business Automation",
  "Custom CRM Development",
  "AI Automation and Chatbots",
  "Custom Software and SaaS",
  "Web Development",
];

const estimateModules: Record<string, string[]> = {
  "ERPNext Implementation": ["Accounting", "Sales and purchasing", "Inventory", "Approvals and roles", "Migration and integrations"],
  "WhatsApp Business Automation": ["Appointment booking", "Template messages", "Lead routing", "Reminders", "Human handoff"],
  "Custom CRM Development": ["Customer records", "Sales pipeline", "Tasks and follow-ups", "Reporting", "Third-party integrations"],
  "AI Automation and Chatbots": ["Knowledge ingestion", "RAG retrieval", "Role-based access", "Human escalation", "Answer evaluation"],
  "Custom Software and SaaS": ["User and role management", "Core records", "Dashboards", "Workflow automation", "APIs"],
  "Web Development": ["Portal or dashboard", "Responsive pages", "Forms and approvals", "Search", "Analytics and integrations"],
};

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Tech Agenz | Software Projects" },
      {
        name: "description",
        content:
          "Contact Tech Agenz to discuss custom software, AI automation, WhatsApp workflows, or ERPNext.",
      },
      {
        property: "og:title",
        content: "Contact Tech Agenz | Software Projects",
      },
      {
        property: "og:description",
        content:
          "Contact Tech Agenz to discuss a software project, automation workflow, or ERPNext system.",
      },
      { property: "og:url", content: "https://techagenz.com/contact" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Contact Tech Agenz — AI & Software Engineering" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Contact Tech Agenz | Software Projects",
      },
      {
        name: "twitter:description",
        content:
          "Discuss custom software, AI automation, WhatsApp workflows, or ERPNext with Tech Agenz.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      { name: "twitter:image:alt", content: "Contact Tech Agenz — AI & Software Engineering" },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(contactPageSchema),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    servicesNeeded: [] as string[],
    modulesNeeded: [] as string[],
    numberOfUsers: "",
    preferredStart: "",
    budgetRange: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailNotification, setEmailNotification] = useState<EnquiryEmailNotificationStatus | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleEstimateValue = (
    field: "servicesNeeded" | "modulesNeeded",
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    setEmailNotification(null);

    try {
      const result = await submitEnquiry(formData, turnstileToken);
      setEmailNotification(result.emailNotification);
      setStatus("sent");
      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
        servicesNeeded: [],
        modulesNeeded: [],
        numberOfUsers: "",
        preferredStart: "",
        budgetRange: "",
      });
      if (typeof window !== "undefined" && "gtag" in window) {
        (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag(
          "event",
          "contact_form_submit",
          { form_location: "contact_page" },
        );
        (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag(
          "event",
          "estimate_request",
          {
            services_needed: formData.servicesNeeded.join(", "),
            modules_needed: formData.modulesNeeded.join(", "),
          },
        );
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to deliver enquiry. Please contact info@techagenz.com or WhatsApp directly.",
      );
    } finally {
      setTurnstileToken("");
      setTurnstileResetSignal((signal) => signal + 1);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
              Discuss your software or automation project
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Share what you are trying to improve or build. Tech Agenz can help explore custom
              software, AI automation, WhatsApp workflows, and ERPNext.
            </p>
          </div>
        </section>

        {/* Contact Grid: Details + Form */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
              {/* Left Column: Direct Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-2xl font-bold sm:text-3xl">
                    Get in touch directly
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Contact us with a new project, a technical question, or a request for support.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href="mailto:info@techagenz.com"
                    onClick={() => {
                      if (typeof window !== "undefined" && "gtag" in window) {
                        (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag(
                          "event",
                          "email_click",
                          { link_location: "contact_page" },
                        );
                      }
                    }}
                    className="flex items-center gap-4 border-t border-border py-4 transition-colors hover:text-brand"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-muted-foreground">Direct Email</div>
                      <div className="font-medium text-foreground">info@techagenz.com</div>
                    </div>
                  </a>

                  <a
                    href="tel:+923394555004"
                    onClick={() => {
                      if (typeof window !== "undefined" && "gtag" in window) {
                        (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag(
                          "event",
                          "phone_click",
                          { link_location: "contact_page" },
                        );
                      }
                    }}
                    className="flex items-center gap-4 border-t border-border py-4 transition-colors hover:text-brand"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-muted-foreground">Direct Phone</div>
                      <div className="font-medium text-foreground">+92 339 4555004</div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/923394555004?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20project%20with%20Tech%20Agenz."
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (typeof window !== "undefined" && "gtag" in window) {
                        (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag(
                          "event",
                          "whatsapp_click",
                          { method: "contact_page" },
                        );
                      }
                    }}
                    className="flex items-center gap-4 border-t border-border py-4 transition-colors hover:text-brand"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-muted-foreground">WhatsApp & Phone</div>
                      <div className="font-medium text-foreground">+92 339 4555004</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 border-t border-border py-4">
                    <MapPin className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-muted-foreground">Location</div>
                      <div className="font-medium text-foreground">Based in Pakistan</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border/60 pt-6">
                  <div className="text-sm font-medium text-muted-foreground">
                    Connect on Socials
                  </div>
                  <div className="mt-4 flex gap-3">
                    <a
                      href="https://www.linkedin.com/in/haider5617/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-md border border-border transition-colors hover:text-brand"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5 text-muted-foreground" />
                    </a>
                    <a
                      href="https://github.com/AliHaider3435"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-md border border-border transition-colors hover:text-brand"
                      aria-label="GitHub"
                    >
                      <Github className="h-5 w-5 text-muted-foreground" />
                    </a>
                  </div>
                </div>

                <div className="border-t border-border pt-5">
                  <h3 className="text-sm font-medium">Before you send</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Share only the project details you are comfortable including. Any
                    confidentiality terms can be discussed during project scoping.
                  </p>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div>
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 border-t border-border pt-6 sm:pt-0 sm:border-t-0 sm:border-l sm:pl-8"
                >
                  <h2 className="font-display text-xl font-semibold">Send an enquiry</h2>
                  <p className="text-xs text-muted-foreground">
                    Share the details you are comfortable including. Avoid sending sensitive
                    information.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm text-muted-foreground">
                      <span className="mb-1 block font-medium">Your Name *</span>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                        maxLength={100}
                        className="w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="e.g. Alex Johnson"
                      />
                    </label>

                    <label className="text-sm text-muted-foreground">
                      <span className="mb-1 block font-medium">Your Email *</span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        maxLength={254}
                        className="w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  <label className="block text-sm text-muted-foreground">
                    <span className="mb-1 block font-medium">Company or Organization</span>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      maxLength={100}
                      className="w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="e.g. Acme Corp"
                    />
                  </label>

                  <fieldset className="text-sm text-muted-foreground">
                    <legend className="mb-2 block font-medium">Services needed (optional)</legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {estimateServices.map((service) => (
                        <label key={service} className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={formData.servicesNeeded.includes(service)}
                            onChange={() => toggleEstimateValue("servicesNeeded", service)}
                            className="mt-0.5"
                          />
                          <span>{service}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="text-sm text-muted-foreground">
                    <legend className="mb-2 block font-medium">Modules needed (optional)</legend>
                    <div className="space-y-3">
                      {estimateServices
                        .filter((service) => formData.servicesNeeded.includes(service))
                        .map((service) => (
                          <div key={service} className="rounded-md border border-border p-3">
                            <p className="mb-2 font-medium text-foreground">{service}</p>
                            <div className="grid gap-2 sm:grid-cols-2">
                              {estimateModules[service].map((module) => (
                                <label key={module} className="flex items-start gap-2">
                                  <input
                                    type="checkbox"
                                    checked={formData.modulesNeeded.includes(module)}
                                    onChange={() => toggleEstimateValue("modulesNeeded", module)}
                                    className="mt-0.5"
                                  />
                                  <span>{module}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <label className="text-sm text-muted-foreground">
                      <span className="mb-1 block font-medium">Number of users</span>
                      <input
                        type="number"
                        name="numberOfUsers"
                        value={formData.numberOfUsers}
                        onChange={handleChange}
                        min="1"
                        max="100000"
                        className="w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="Optional"
                      />
                    </label>
                    <label className="text-sm text-muted-foreground">
                      <span className="mb-1 block font-medium">Preferred start</span>
                      <select
                        name="preferredStart"
                        value={formData.preferredStart}
                        onChange={(event) =>
                          setFormData((prev) => ({
                            ...prev,
                            preferredStart: event.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">Optional</option>
                        <option>Immediately</option>
                        <option>Within 1 month</option>
                        <option>Within 3 months</option>
                        <option>Within 6 months</option>
                        <option>Flexible</option>
                      </select>
                    </label>
                    <label className="text-sm text-muted-foreground">
                      <span className="mb-1 block font-medium">Budget range</span>
                      <select
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={(event) =>
                          setFormData((prev) => ({ ...prev, budgetRange: event.target.value }))
                        }
                        className="w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">Optional</option>
                        <option>Small scope</option>
                        <option>Medium scope</option>
                        <option>Large scope</option>
                        <option>Not sure yet</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-sm text-muted-foreground">
                    <span className="mb-1 block font-medium">Project details & goals *</span>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      minLength={10}
                      maxLength={3000}
                      rows={5}
                      className="w-full rounded-md border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="Briefly describe what you're looking to engineer, target timeline, or specific requirements..."
                    />
                  </label>

                  <TurnstileWidget
                    onToken={setTurnstileToken}
                    onError={() =>
                      setErrorMessage("Secure verification could not be loaded. Please try again.")
                    }
                    resetSignal={turnstileResetSignal}
                  />

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "sending" || !turnstileToken}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending enquiry..." : "Send enquiry"}{" "}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {status === "sent" && (
                    <div
                      className="border-l-2 border-emerald-700 pl-4 text-sm text-emerald-800"
                      role="status"
                    >
                      {emailNotification === "accepted"
                        ? "Your enquiry was saved, and the team notification was accepted by our email provider."
                        : "Your enquiry was saved, but the team notification email could not be sent. Please also contact info@techagenz.com or WhatsApp us to ensure we see your request."}
                    </div>
                  )}

                  {status === "error" && (
                    <div
                      className="border-l-2 border-red-700 pl-4 text-sm text-red-800"
                      role="alert"
                    >
                      {errorMessage ||
                        "Something went wrong — please try again or email info@techagenz.com directly."}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* What Happens Next Section */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">What happens next?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                These are common next steps when discussing a project.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Enquiry Review",
                  desc: "We review the information you share and clarify any open questions.",
                },
                {
                  title: "Discovery Call",
                  desc: "Discuss the current process, technical needs, and project goals.",
                },
                {
                  title: "Project Proposal",
                  desc: "Review a proposed scope, approach, and delivery plan.",
                },
                {
                  title: "Project Planning",
                  desc: "Agree on responsibilities, tools, and the next steps before work begins.",
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-border py-5">
                  <h3 className="font-display text-base font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flexible Engagement Models Section */}
        <section className="relative pb-24 border-t border-border/60 pt-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium text-muted-foreground">Ways to work together</p>
              <h2 className="mt-4 font-display text-2xl sm:text-4xl">
                Choose an approach that fits the project
              </h2>
              <p className="mt-3 text-xs text-muted-foreground sm:text-base leading-relaxed">
                Project scope, team structure, and collaboration terms are discussed for each
                engagement.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="border-t border-border py-6">
                <div>
                  <p className="text-sm text-muted-foreground">Project delivery</p>
                  <h3 className="font-display text-xl font-bold mt-2 text-foreground">
                    Custom software projects
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    A defined scope and delivery plan can be prepared around your requirements and
                    agreed in a project proposal.
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-foreground/90">
                    <li>
                      <span>Scope and deliverables</span>
                    </li>
                    <li>
                      <span>Milestones and review points</span>
                    </li>
                    <li>
                      <span>Support needs discussed in advance</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-border py-6">
                <div>
                  <p className="text-sm text-muted-foreground">Team extension</p>
                  <h3 className="font-display text-xl font-bold mt-2 text-foreground">
                    Additional engineering support
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Discuss the roles, collaboration style, technology, and availability needed to
                    support your existing team.
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-foreground/90">
                    <li>
                      <span>Role and skill requirements</span>
                    </li>
                    <li>
                      <span>Communication and review process</span>
                    </li>
                    <li>
                      <span>Engagement terms</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-border py-6">
                <div>
                  <p className="text-sm text-muted-foreground">Technical advisory</p>
                  <h3 className="font-display text-xl font-bold mt-2 text-foreground">
                    Architecture and code review
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Review an existing system, discuss architecture choices, or plan a migration
                    based on your goals and constraints.
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-foreground/90">
                    <li className="flex items-center gap-2">
                      <span>Architecture findings</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span>Security and performance considerations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span>Recommended next steps</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;
