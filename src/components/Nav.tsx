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
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        Skip to main content
      </a>

      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background"
        role="banner"
      >
        <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Tech Agenz — Home"
          >
            <img
              src={logo}
              alt="Tech Agenz"
              title="Tech Agenz"
              className="h-8 w-8 object-contain"
              width={40}
              height={40}
            />
            <span className="font-display text-base font-medium text-foreground">Tech Agenz</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-5 text-sm text-muted-foreground lg:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                activeOptions={{ exact: false }}
                activeProps={{
                  className: "text-foreground font-medium",
                  "aria-current": "page" as const,
                }}
                className="py-2 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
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
              className="hidden min-h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex"
            >
              Let&apos;s talk
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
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
              className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-border bg-background p-3 text-popover-foreground lg:hidden"
            >
              {/* Mobile nav includes Home */}
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                activeOptions={{ exact: true }}
                activeProps={{
                  className: "text-foreground font-medium",
                  "aria-current": "page" as const,
                }}
                className="flex items-center justify-between px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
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
                    className: "text-foreground font-medium",
                    "aria-current": "page" as const,
                  }}
                  className="flex items-center justify-between px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <span>{item.label}</span>
                </Link>
              ))}

              <div className="mt-2 border-t border-border pt-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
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
