import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.webp?no-inline";

const navItems = [
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Portfolio", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blogs" },
];

function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Add subtle scroll state for glass intensity
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4" role="banner">
        <div
          className={`glass-card relative flex w-full max-w-7xl items-center justify-between rounded-2xl px-3 py-1.5 transition-all duration-300 sm:rounded-full sm:px-5 ${scrolled ? "shadow-lg shadow-black/[0.04]" : ""}`}
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Tech Agenz — Home"
          >
            <img
              src={logo}
              alt="Tech Agenz"
              className="h-10 w-10 object-contain"
              width={40}
              height={40}
            />
            <span className="font-display text-sm font-semibold tracking-tight text-foreground sm:text-base">
              Tech Agenz
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 text-sm text-foreground/70 lg:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                activeOptions={{ exact: false }}
                activeProps={{
                  className: "text-brand font-semibold bg-accent",
                  "aria-current": "page" as const,
                }}
                className="rounded-full px-3.5 py-2 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              aria-label="Book a discovery call with Tech Agenz"
              className="hidden min-h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition duration-200 hover:-translate-y-0.5 hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex"
            >
              Let&apos;s talk
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div
              id="mobile-navigation"
              role="navigation"
              aria-label="Mobile navigation"
              className="absolute left-0 right-0 top-full mt-3 flex flex-col gap-1 rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-xl shadow-black/10 lg:hidden"
            >
              {/* Mobile nav includes Home */}
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                activeOptions={{ exact: true }}
                activeProps={{
                  className: "text-brand font-semibold bg-accent",
                  "aria-current": "page" as const,
                }}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <span>Home</span>
              </Link>

              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  activeOptions={{ exact: false }}
                  activeProps={{
                    className: "text-brand font-semibold bg-accent",
                    "aria-current": "page" as const,
                  }}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <span>{item.label}</span>
                </Link>
              ))}

              <div className="mt-2 border-t border-border pt-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand"
                >
                  Let&apos;s talk
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

export default Nav;
