import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileText,
  Shield,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Tech Agenz" },
      {
        name: "description",
        content:
          "Review the terms for Tech Agenz services, including software projects, intellectual property, delivery, and support.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Terms of Service | Tech Agenz" },
      {
        name: "twitter:description",
        content: "Read the terms for Tech Agenz software projects, delivery, and support.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Terms of Service — Tech Agenz" },
      {
        property: "og:description",
        content: "Transparent terms and conditions governing engineering services with Tech Agenz.",
      },
      { property: "og:url", content: "https://techagenz.com/terms" },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/terms" }],
  }),
  component: TermsOfServicePage,
});

function TermsOfServicePage() {
  const lastUpdated = "October 30, 2026";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl sm:text-5xl">Terms of Service</h1>
            <p className="mt-4 text-sm text-muted-foreground">
              Effective & Last Updated: <strong>{lastUpdated}</strong>
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="space-y-12 text-sm leading-6 text-foreground/90 sm:text-base">
              {/* 1. Acceptance */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  1. Acceptance of Terms
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  These Terms are a legally binding agreement between you (&ldquo;Client,&rdquo;
                  &ldquo;User,&rdquo; or &ldquo;you&rdquo;) and <strong>Tech Agenz</strong>{" "}
                  (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; or &ldquo;us&rdquo;), registered in
                  Pakistan. If you visit our website, buy our services, or hire us for software,
                  WhatsApp automation, or ERPNext work, you agree to these Terms and our{" "}
                  <Link to="/privacy" className="text-brand underline hover:text-brand/80">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              {/* 2. Scope of Services */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  2. Scope of Engineering Services
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Tech Agenz provides custom software, AI, and integration services. These may
                  include:
                </p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0" />
                    <span>WhatsApp Business API and clinic booking tools</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0" />
                    <span>ERPNext v15 setup and Frappe multi-warehouse systems</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0" />
                    <span>Cloud point-of-sale and kitchen display systems</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0" />
                    <span>Custom web apps using React 19, Node.js, and PostgreSQL</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0" />
                    <span>Legal practice websites and client inquiry forms</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0" />
                    <span>AI chatbots that search approved sources (RAG)</span>
                  </li>
                </ul>
              </div>

              {/* 3. Statements of Work & Deliverables */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  3. Statements of Work (SOW) & Milestones
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Each project uses a proposal or Statement of Work (SOW). It lists the scope,
                  deliverables, tools, acceptance checks, dates, and payment terms. Any change to
                  the scope must be agreed in a written Change Request.
                </p>
              </div>

              {/* 4. Intellectual Property Rights */}
              <div className="border-t border-border pt-6">
                <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                  <Shield className="h-5 w-5 text-brand" /> 4. Intellectual Property & Code
                  Ownership
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  <strong>Client Deliverables:</strong> After you pay all project milestones, Tech
                  Agenz assigns you its rights to the custom app code, database designs, and other
                  assets made for your project.
                </p>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  <strong>Pre-Existing IP & Open-Source:</strong> Tech Agenz keeps its existing
                  libraries, scripts, and developer tools. Open-source frameworks such as React,
                  Frappe, ERPNext, PostgreSQL, and Node.js remain under their own licenses (MIT, GNU
                  GPL, or Apache 2.0).
                </p>
              </div>

              {/* 5. Payment Terms & Invoicing */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  5. Commercial Terms & Invoicing
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Unless otherwise agreed in a specific contract:
                </p>
                <ul className="mt-3 space-y-2 text-muted-foreground list-disc list-inside text-xs sm:text-sm">
                  <li>
                    Fixed-price projects are billed by milestone (for example, 30% up front, 40% at
                    the demo, and 30% at launch).
                  </li>
                  <li>
                    Invoices are due within 7 business days. Pay by bank transfer or an approved
                    online payment service.
                  </li>
                  <li>
                    Monthly support, cloud hosting, and maintenance fees are billed on the first day
                    of each billing cycle.
                  </li>
                </ul>
              </div>

              {/* 6. Warranties & SLA */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  6. Production Warranty & Bug Support
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Tech Agenz provides a <strong>30-day warranty after launch</strong> for custom
                  software. During this time, we fix verified bugs or differences from the agreed
                  specifications at no extra charge.
                </p>
              </div>

              {/* 7. Limitation of Liability */}
              <div className="border-t border-border pt-6">
                <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-400" /> 7. Limitation of Liability
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  As far as the law allows, Tech Agenz, its directors, staff, and contractors are
                  not liable for indirect, incidental, punitive, or consequential losses. This
                  includes lost profits, damaged data, or business interruption caused by using or
                  being unable to use the software. Tech Agenz&rsquo;s total liability is limited to
                  the fees you paid under the specific SOW in the three (3) months before the claim.
                </p>
              </div>

              {/* 8. Governing Law & Jurisdiction */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  8. Governing Law & Dispute Resolution
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  These Terms and any dispute are governed by the laws of the{" "}
                  <strong>Islamic Republic of Pakistan</strong>. The courts in{" "}
                  <strong>Pakistan</strong> have exclusive authority to settle disputes. Both
                  parties agree to first try to resolve a dispute through good-faith discussion.
                </p>
              </div>

              {/* 9. Contact Details */}
              <div className="border-t border-border pt-6">
                <h2 className="font-display text-xl font-bold text-foreground">
                  9. Inquiries Regarding Terms
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
                  For questions about these Terms or to request a Master Services Agreement (MSA),
                  contact us:
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
                  <div className="flex items-center gap-2 text-foreground">
                    <Mail className="h-4 w-4 text-brand" />
                    <a href="mailto:info@techagenz.com" className="hover:underline">
                      info@techagenz.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Phone className="h-4 w-4 text-brand" />
                    <a href="tel:+923394555004" className="hover:underline">
                      +92 339 4555004
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <MapPin className="h-4 w-4 text-brand" />
                    <span>Pakistan</span>
                  </div>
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

export default TermsOfServicePage;
