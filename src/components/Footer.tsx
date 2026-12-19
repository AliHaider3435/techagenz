import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.webp?no-inline";
import { siteConfig } from "@/content";

const whatsappUrl = `https://wa.me/${siteConfig.contact.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hi, I'd like to discuss a project with Tech Agenz.")}`;

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-border px-5 py-12 sm:px-8 sm:py-16"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-2" aria-label="Tech Agenz home">
            <img
              src={logo}
              alt="Tech Agenz logo"
              title="Tech Agenz"
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="h-10 w-10 object-contain"
            />
            <span className="font-display font-bold tracking-tight">Tech Agenz</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            Custom software, automation, and AI applications for business workflows.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Remote-first software team serving clients worldwide.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              href="https://www.linkedin.com/company/145607539/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://github.com/techagenz" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href="https://www.instagram.com/tech_agenz/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61592484467412"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>

        <nav aria-label="Services">
          <p role="heading" aria-level={2} className="font-display text-sm font-bold">
            Services
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/services/$slug" params={{ slug: "business-automation" }}>
                Business automation
              </Link>
            </li>
            <li>
              <Link to="/services/$slug" params={{ slug: "whatsapp-automation" }}>
                WhatsApp automation
              </Link>
            </li>
            <li>
              <Link to="/services/$slug" params={{ slug: "ai-chatbots" }}>
                AI chatbots
              </Link>
            </li>
            <li>
              <Link to="/services/$slug" params={{ slug: "custom-software" }}>
                Custom software
              </Link>
            </li>
            <li>
              <Link to="/services/$slug" params={{ slug: "erpnext" }}>
                ERPNext
              </Link>
            </li>
            <li>
              <Link to="/services/$slug" params={{ slug: "web-dev" }}>
                Web applications
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <p role="heading" aria-level={2} className="font-display text-sm font-bold">
            Company
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/industries">Industries</Link>
            </li>
            <li>
              <Link to="/work">Case studies</Link>
            </li>
            <li>
              <Link to="/blogs">Articles</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        <div>
          <p role="heading" aria-level={2} className="font-display text-sm font-bold">
            Get in touch
          </p>
          <div className="mt-4 space-y-3 text-sm text-muted-foreground">
            <a href={`mailto:${siteConfig.contact.email}`} className="block">
              {siteConfig.contact.email}
            </a>
            <a href={`tel:${siteConfig.contact.phone}`} className="block">
              {siteConfig.contact.displayPhone}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-4 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© {year} Tech Agenz. All rights reserved.</span>
        <div className="flex gap-5">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
