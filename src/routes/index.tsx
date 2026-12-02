import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { submitEnquiry } from "@/api/send-enquiry";
import type { EnquiryEmailNotificationStatus } from "@/api/send-enquiry";
import { getFeaturedHomepageProjects, homeServices, projects } from "@/content";
import type { CaseStudy } from "@/content";
import { homepageBlogPosts } from "@/content/blogs/homepage";
import type { HomepageBlogCard } from "@/content/blogs/homepage";
import robotHero from "@/assets/robot-hero.webp";

const SplineScene = lazy(() =>
  import("@/components/ui/spline-scene").then((module) => ({ default: module.SplineScene })),
);
const robotScene = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

export const Route = createFileRoute("/")({
  loader: () => ({
    projects: getFeaturedHomepageProjects(projects),
    blogs: homepageBlogPosts,
  }),
  head: () => ({
    meta: [
      { title: "Tech Agenz — AI-Powered Software House in Pakistan" },
      {
        name: "description",
        content:
          "Tech Agenz is a software house in Pakistan building custom software, AI automation, WhatsApp solutions, and digital platforms that simplify operations and support business growth.",
      },
      {
        name: "keywords",
        content:
          "AI automation services Pakistan, AI agents and workflow automation, generative AI integration, software house in Pakistan, custom software development Pakistan, ERPNext implementation, WhatsApp automation",
      },
      { property: "og:title", content: "Tech Agenz — AI-Powered Software House in Pakistan" },
      {
        property: "og:description",
        content:
          "Simplify complex operations, automate repetitive tasks, and build smarter digital experiences with Tech Agenz.",
      },
      { property: "og:url", content: "https://techagenz.com/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Tech Agenz — AI Automation & Custom Software Development",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Tech Agenz — AI-Powered Software House in Pakistan" },
      {
        name: "twitter:description",
        content:
          "Simplify complex operations, automate repetitive tasks, and build smarter digital experiences with Tech Agenz. AI Automation, WhatsApp Automation, ERPNext & Custom Software.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      {
        name: "twitter:image:alt",
        content: "Tech Agenz — AI Automation & Custom Software Development",
      },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/" }],
  }),
  component: Index,
});

function Index() {
  const { projects: featuredProjects, blogs } = Route.useLoaderData();

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <Process />
        <Portfolio projects={featuredProjects} />
        <BlogsTeaser posts={blogs} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [robotLoaded, setRobotLoaded] = useState(false);

  useEffect(() => {
    setMotionAllowed(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section
      id="home"
      className="hero-section relative isolate overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32"
    >
      <div aria-hidden className="hero-light pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-start justify-between gap-6 text-xs font-medium text-muted-foreground sm:text-sm">
          <span>Based in Pakistan</span>
          <span className="text-right">Working worldwide</span>
        </div>

        <div className="hero-stage relative mx-auto mt-8 flex min-h-[62svh] items-center justify-center sm:mt-5 sm:min-h-[70svh]">
          <h1 className="hero-title absolute left-1/2 top-[6%] z-30 w-full -translate-x-1/2 text-center font-display text-[clamp(4rem,7.5vw,8rem)] font-black leading-[0.86] tracking-[-0.075em] text-foreground max-sm:top-[11%] max-sm:text-[clamp(2rem,9.5vw,3.75rem)]">
            <span className="block max-sm:inline">Where Business Logic</span>{" "}
            <span className="block max-sm:inline">Meets Technical Mastery.</span>
          </h1>

          <div
            className="hero-robot pointer-events-none absolute left-1/2 top-[70%] z-20 aspect-[0.8] w-[min(74vw,450px)] -translate-x-1/2 -translate-y-1/2 max-sm:top-[74%] max-sm:w-[min(60vw,340px)] sm:w-[min(34vw,400px)] lg:w-[min(24vw,280px)]"
            aria-hidden="true"
          >
            <img
              src={robotHero}
              alt=""
              width={500}
              height={625}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${
                robotLoaded ? "opacity-0" : "opacity-100"
              }`}
            />
            {motionAllowed && (
              <Suspense fallback={null}>
                <SplineScene
                  scene={robotScene}
                  className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
                    robotLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setRobotLoaded(true)}
                />
              </Suspense>
            )}
          </div>

          <div
            aria-hidden
            className="hero-ground pointer-events-none absolute bottom-[7%] left-1/2"
          />
          <span className="absolute bottom-1 left-0 text-xs text-muted-foreground sm:bottom-4">
            AI systems
          </span>
          <span className="absolute bottom-1 right-0 text-xs text-muted-foreground sm:bottom-4">
            Custom software
          </span>
        </div>

        <div className="mx-auto mt-7 flex max-w-3xl flex-col items-center text-center">
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Custom software and AI automation that help businesses run smarter and move forward.
          </p>
          <div className="mt-6 flex items-center gap-6">
            <Link
              to="/contact"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Talk to our team
            </Link>
            <Link
              to="/work"
              className="text-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand"
            >
              See our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="font-display text-4xl font-black leading-[0.98] tracking-[-0.07em] sm:text-6xl">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Less busywork. More meaningful progress."
          description="We build practical systems around the way your business works, from connected workflows to custom platforms."
        />
        <div className="mt-14 grid gap-x-16 md:grid-cols-2">
          {homeServices.map((service) => (
            <Link
              key={service.title}
              to="/services"
              className="group border-t border-border py-6 transition-colors hover:border-brand"
            >
              <h3 className="font-display text-xl font-bold tracking-tight transition-colors group-hover:text-brand sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                {service.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="border-y border-border px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <SectionHeading
          title="Clear thinking. Careful execution."
          description="Good technology starts with understanding the people and process it needs to serve."
        />
        <div className="grid gap-8 sm:grid-cols-3">
          <ProcessPoint
            title="Understand"
            description="Map the real problem, the constraints and what a better outcome means."
          />
          <ProcessPoint
            title="Build"
            description="Shape a focused solution and deliver it in clear, reviewable steps."
          />
          <ProcessPoint
            title="Improve"
            description="Learn from real use and keep making the system more useful."
          />
        </div>
      </div>
    </section>
  );
}

function ProcessPoint({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h3 className="font-display text-xl font-bold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  );
}

function Portfolio({ projects: featuredProjects }: { projects: CaseStudy[] }) {
  return (
    <section id="portfolio" className="px-5 py-24 sm:px-8 sm:py-32">
      <span id="work" className="sr-only" />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            title="Work shaped around real needs."
            description="A selection of platforms and workflows built with the people who use them."
          />
          <Link
            to="/work"
            className="w-fit shrink-0 text-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand"
          >
            All case studies
          </Link>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectItem key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project }: { project: CaseStudy }) {
  return (
    <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
      <div className="aspect-[1.35] overflow-hidden bg-muted">
        <img
          src={project.coverImage}
          alt={project.coverImageAlt ?? project.shortTitle}
          width={900}
          height={580}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
        />
      </div>
      <p className="mt-5 text-xs text-muted-foreground">{project.clientType}</p>
      <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight transition-colors group-hover:text-brand">
        {project.shortTitle}
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.solution.heading}</p>
    </Link>
  );
}

function BlogsTeaser({ posts }: { posts: HomepageBlogCard[] }) {
  return (
    <section id="blogs" className="border-y border-border px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <SectionHeading
            title="Ideas for better systems."
            description="Practical notes on automation, AI and software for growing teams."
          />
          <Link
            to="/blogs"
            className="mt-7 inline-block text-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand"
          >
            Read all articles
          </Link>
        </div>
        <div>
          {posts.map((post) => (
            <Link
              key={post.id}
              to="/blogs/$slug"
              params={{ slug: post.id }}
              className="block border-b border-border py-5 first:border-t transition-colors hover:text-brand"
            >
              <p className="text-xs text-muted-foreground">{post.category}</p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight sm:text-xl">
                {post.title}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground">{post.readTime}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailNotification, setEmailNotification] = useState<EnquiryEmailNotificationStatus | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    setEmailNotification(null);

    try {
      const result = await submitEnquiry(formData, turnstileToken);
      setEmailNotification(result.emailNotification);
      setStatus("sent");
      setFormData({ name: "", email: "", company: "", message: "" });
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
    <section id="contact" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <SectionHeading
            title="Let’s make the next step clear."
            description="Tell us what’s slowing your team down or what you’d like to build. We’ll take it from there."
          />
          <a
            href="mailto:info@techagenz.com"
            className="mt-7 inline-block text-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand"
          >
            info@techagenz.com
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Name">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                className="form-input border-x-0 border-t-0 border-b border-border bg-transparent px-0"
                placeholder="Your name"
              />
            </FormField>
            <FormField label="Work email">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={254}
                autoComplete="email"
                className="form-input border-x-0 border-t-0 border-b border-border bg-transparent px-0"
                placeholder="you@company.com"
              />
            </FormField>
          </div>
          <FormField label="Company">
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              maxLength={100}
              autoComplete="organization"
              className="form-input border-x-0 border-t-0 border-b border-border bg-transparent px-0"
              placeholder="Your company"
            />
          </FormField>
          <FormField label="Project details">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              minLength={10}
              maxLength={3000}
              rows={4}
              className="form-input resize-y border-x-0 border-t-0 border-b border-border bg-transparent px-0"
              placeholder="What are you hoping to improve?"
            />
          </FormField>
          <TurnstileWidget
            onToken={setTurnstileToken}
            onError={() =>
              setErrorMessage("Secure verification could not be loaded. Please try again.")
            }
            resetSignal={turnstileResetSignal}
          />
          <div className="space-y-3">
            <button
              type="submit"
              disabled={status === "sending" || !turnstileToken}
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send enquiry"}
            </button>
            {status === "sent" && (
              <p className="text-sm text-emerald-700" role="status">
                {emailNotification === "accepted"
                  ? "Your enquiry was saved and the team notification was accepted by our email provider. We’ll follow up within 24 hours."
                  : "Your enquiry was saved, but the team notification email could not be sent. Please also contact info@techagenz.com or WhatsApp us to ensure we see your request."}
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-700" role="alert">
                {errorMessage ||
                  "Something went wrong — please try again or email info@techagenz.com directly."}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium text-foreground">
      <span className="mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}
