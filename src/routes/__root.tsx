import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import bodyFont from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import logo from "@/assets/logo.webp?no-inline";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    console.error("[root error boundary]", error);
  }, [error]);

  const errorMessage =
    error instanceof Error
      ? error.message
      : typeof error === "object" && error !== null && "message" in error
        ? String((error as { message: unknown }).message)
        : "An unexpected error occurred while loading this view. Please try again or return home.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 py-20 text-center">
      <div className="mx-auto max-w-md">
        <h2 className="text-2xl text-foreground">Something went wrong</h2>
        <p className="mt-3 text-sm text-muted-foreground">{errorMessage}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const localBusinessSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Tech Agenz",
  alternateName: "TechAgenz",
  url: "https://techagenz.com",
  logo: "https://techagenz.com/logo.webp",
  image: "https://techagenz.com/og-image.jpg",
  description:
    "Tech Agenz is a software development and automation company based in Pakistan, working on custom software, WhatsApp workflows, and business automation.",
  telephone: "+923394555004",
  email: "info@techagenz.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Canal Road, Near Pull Sheikh Jallu",
    addressLocality: "Layyah",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  serviceType: [
    "Custom Software Development",
    "AI Development and Integration",
    "Business Process Automation",
    "WhatsApp AI Agents",
    "Web Application Development",
    "SaaS Product Development",
    "API Integration",
    "Digital Transformation Consulting",
  ],
  sameAs: ["https://www.linkedin.com/in/haider5617/", "https://github.com/AliHaider3435"],
  founder: {
    "@type": "Person",
    name: "Ali Haider",
    jobTitle: "Managing Director",
    url: "https://www.linkedin.com/in/haider5617/",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Business Process Automation",
    "WhatsApp Business API",
    "Custom Software Development",
    "React.js",
    "Node.js",
    "n8n Workflow Automation",
    "ERPNext",
  ],
});

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        name: "google-adsense-account",
        content: "ca-pub-2324408013770466",
      },
      { title: "Tech Agenz — AI-Powered Software House in Pakistan" },
      {
        name: "description",
        content:
          "Tech Agenz is an AI automation and custom software house in Pakistan helping businesses simplify operations, automate workflows, and build smarter digital experiences with WhatsApp Automation & ERPNext.",
      },
      { name: "author", content: "Tech Agenz" },
      { property: "og:site_name", content: "Tech Agenz" },
      { property: "og:title", content: "Tech Agenz — AI-Powered Software House in Pakistan" },
      {
        property: "og:description",
        content:
          "AI automation and custom software development in Pakistan: WhatsApp automation, ERPNext implementation, and bespoke enterprise platforms.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://techagenz.com/" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Tech Agenz — AI-Powered Software House and Business Automation Company",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@techagenz" },
      { name: "twitter:title", content: "Tech Agenz — AI-Powered Software House in Pakistan" },
      {
        name: "twitter:description",
        content:
          "AI automation, WhatsApp business solutions, ERPNext systems, and custom software from Tech Agenz in Pakistan.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      {
        name: "twitter:image:alt",
        content: "Tech Agenz — AI-Powered Software House and Business Automation Company",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preload",
        href: bodyFont,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: logo, type: "image/webp" },
      // DNS-prefetch for AdSense
      { rel: "dns-prefetch", href: "https://pagead2.googlesyndication.com" },
      // DNS-prefetch for Vercel Analytics
      { rel: "dns-prefetch", href: "https://vitals.vercel-insights.com" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: localBusinessSchema }}
        />
        {/* Load AdSense after the page load so ad scripts do not compete with initial rendering. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function loadAds(){if(document.querySelector('script[data-adsense-client]'))return;var script=document.createElement('script');script.async=true;script.crossOrigin='anonymous';script.dataset.adsenseClient='true';script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2324408013770466';document.head.appendChild(script)}window.addEventListener('load',function(){window.setTimeout(function(){if('requestIdleCallback'in window){window.requestIdleCallback(loadAds,{timeout:3000})}else{loadAds()}},4000)},{once:true})})();`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Analytics />
    </QueryClientProvider>
  );
}
