import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, Eye, FileText, CheckCircle2, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Tech Agenz" },
      {
        name: "description",
        content:
          "Learn what information Tech Agenz collects, how it is used, and the choices available to you.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Privacy Policy | Tech Agenz" },
      {
        name: "twitter:description",
        content: "Learn what information we collect, how we use it, and the choices you have.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Privacy Policy — Tech Agenz" },
      {
        property: "og:description",
        content: "Transparent data protection and privacy practices at Tech Agenz.",
      },
      { property: "og:url", content: "https://techagenz.com/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/privacy" }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  const lastUpdated = "October 30, 2026";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl sm:text-5xl">Privacy Policy</h1>
            <p className="mt-4 text-sm text-muted-foreground">
              Effective & Last Updated: <strong>{lastUpdated}</strong>
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="space-y-12 text-sm leading-6 text-foreground/90 sm:text-base">
              {/* Introduction */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">1. Introduction</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  <strong>Tech Agenz</strong> is a software and AI company in Pakistan. In this
                  policy, &ldquo;we&rdquo; means Tech Agenz. We aim to protect your personal data
                  and respect your privacy rights.
                </p>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  This policy explains how we collect, use, store, and protect information when you
                  visit <strong>https://techagenz.com</strong>, contact us, use our tools, or work
                  with us.
                </p>
              </div>

              {/* Information We Collect */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  2. Information We Collect
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We collect data to answer clients, review project requests, and keep our systems
                  safe.
                </p>

                <div className="mt-4 space-y-4">
                  <div className="border-t border-border pt-5">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <FileText className="h-4 w-4 text-brand" /> A. Information You Share With Us
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      When you submit an inquiry form, schedule a software discovery call, or email
                      us, you may provide:
                    </p>
                    <ul className="mt-2 list-disc list-inside text-xs sm:text-sm text-muted-foreground space-y-1">
                      <li>Full Name and Professional Title</li>
                      <li>Business Email Address and Direct Contact Phone Number</li>
                      <li>
                        Company or Practice Name and Industry (e.g., Healthcare, Legal, Retail)
                      </li>
                      <li>Project Scope, Technical Requirements, and Estimated Budget</li>
                      <li>
                        Any confidential documents or preliminary briefs uploaded for technical
                        evaluation
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-border pt-5">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <Eye className="h-4 w-4 text-brand" /> B. Information Collected Automatically
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      When you navigate our website, our hosting servers and analytics tools
                      automatically record standard diagnostic data:
                    </p>
                    <ul className="mt-2 list-disc list-inside text-xs sm:text-sm text-muted-foreground space-y-1">
                      <li>Browser type, version, and device operating system</li>
                      <li>
                        IP address (anonymized for analytics purposes) and approximate geographic
                        location
                      </li>
                      <li>
                        Referring URL, pages visited, time spent per page, and navigation paths
                      </li>
                      <li>HTTP request headers, timestamps, and network latency diagnostics</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Google AdSense & Cookies */}
              <div className="border-y border-border py-6 sm:py-8">
                <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
                  <Lock className="h-5 w-5 text-brand" /> 3. Google AdSense & Third-Party
                  Advertising
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Tech Agenz participates in the <strong>Google AdSense</strong> publisher network
                  to display relevant advertisements across our educational engineering blog. As
                  part of this program:
                </p>
                <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                    <span>
                      <strong>Third-Party Vendor Cookies:</strong> Google and other ad vendors may
                      use cookies to show ads based on your visits to this site or other sites.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                    <span>
                      <strong>DoubleClick / DART Cookies:</strong> Google and its partners may use
                      ad cookies to show ads based on your visits to this site or other sites.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                    <span>
                      <strong>Opting Out of Personalized Advertising:</strong> You can turn off
                      personalized ads by visiting the{" "}
                      <a
                        href="https://www.google.com/settings/ads"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand underline hover:text-brand/80"
                      >
                        Google Ads Settings
                      </a>
                      . Alternatively, you can opt out of a third-party vendor&rsquo;s use of
                      cookies for personalized advertising by visiting{" "}
                      <a
                        href="https://www.aboutads.info"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand underline hover:text-brand/80"
                      >
                        www.aboutads.info
                      </a>
                      .
                    </span>
                  </li>
                </ul>
              </div>

              {/* Cookies & Tracking Technologies */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  4. Cookies & Local Storage
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  A cookie is a small text file saved on your device. It can remember choices or
                  help us measure site use. We use these types:
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold text-foreground text-sm">Essential Cookies</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Needed for site features and to remember your display theme.
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold text-foreground text-sm">Analytics Cookies</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Site-use data measured with Vercel Web Analytics and Speed Insights.
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold text-foreground text-sm">Advertising Cookies</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Used by Google AdSense to manage ads.
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold text-foreground text-sm">Session Storage</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Used on our team portal and client forms to keep draft text after a page
                      refresh.
                    </p>
                  </div>
                </div>
              </div>

              {/* How We Use Your Information */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  5. How We Use Collected Information
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We do not sell, rent, or trade your personal data. We use it to:
                </p>
                <ul className="mt-3 space-y-2 text-muted-foreground list-disc list-inside">
                  <li>Prepare software proposals, quotes, and technical plans</li>
                  <li>Contact you about meetings, WhatsApp questions, or project work</li>
                  <li>Protect our servers, stop automated misuse, and find app errors</li>
                  <li>Meet legal, tax, and regulatory duties in Pakistan</li>
                </ul>
              </div>

              {/* Data Retention & Security */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  6. Data Retention & Security
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We use the following measures to protect your information:
                </p>
                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      <strong>Encryption in Transit:</strong> All network traffic uses TLS 1.3 and
                      modern encryption methods.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      <strong>Isolated Infrastructure:</strong> Database records, appointment
                      schedules, and client briefs are stored in encrypted PostgreSQL clusters with
                      row-level security.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      <strong>Retention Period:</strong> We delete inactive inquiry data after 24
                      months unless it is needed for an active contract, accounting, or legal
                      reasons.
                    </p>
                  </div>
                </div>
              </div>

              {/* User Rights */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  7. Your Privacy Rights
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">You can ask us to:</p>
                <ul className="mt-3 space-y-2 text-muted-foreground list-disc list-inside text-xs sm:text-sm">
                  <li>
                    <strong>Access:</strong> Request a copy of the personal data we hold about you.
                  </li>
                  <li>
                    <strong>Correction:</strong> Correct data that is incomplete or wrong.
                  </li>
                  <li>
                    <strong>Deletion:</strong> Delete your personal data from our systems.
                  </li>
                  <li>
                    <strong>Objection / Restriction:</strong> Object to our use of your personal
                    data for direct marketing.
                  </li>
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  To make a request, email us at{" "}
                  <a href="mailto:info@techagenz.com" className="text-brand underline">
                    info@techagenz.com
                  </a>
                  . We process requests within 14 business days.
                </p>
              </div>

              {/* Children's Privacy */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  8. Children&rsquo;s Privacy
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Our website and services are for businesses, professionals, and adults aged 18 and
                  older. We do not knowingly collect personal information from children under 13, or
                  under 16 where local rules set that age limit. If we learn that a minor shared
                  personal information, we will delete it right away.
                </p>
              </div>

              {/* Contact Information */}
              <div className="border-t border-border pt-6">
                <h2 className="font-display text-xl font-bold text-foreground">
                  9. Privacy Contact
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
                  If you have questions or requests about this policy or Google AdSense, contact us:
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

export default PrivacyPolicyPage;
