import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  MessageSquare,
  Share2,
  Copy,
  Check,
  Tag,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getBlogBySlug, getRelatedBlogPosts, siteConfig } from "@/content";

export const Route = createFileRoute("/blogs/$slug")({
  loader: async ({ params }) => {
    const post = await getBlogBySlug(params.slug);
    if (!post) {
      throw notFound();
    }
    return { post, relatedPosts: await getRelatedBlogPosts(post, 3) };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) {
      return {
        meta: [{ title: "Blog Post Not Found — Tech Agenz" }],
      };
    }

    const postUrl = `${siteConfig.url}/blogs/${post.id}`;
    const imageUrl = new URL(post.image, siteConfig.url).toString();
    const wordCount = post.content.join(" ").split(/\s+/).filter(Boolean).length;
    const dateModified = post.dateModified || post.publishDateIso;

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: [imageUrl],
      datePublished: post.publishDateIso,
      dateModified,
      author: {
        "@type": "Person",
        name: post.author,
      },
      publisher: {
        "@type": "Organization",
        name: "Tech Agenz",
        url: "https://techagenz.com",
        logo: {
          "@type": "ImageObject",
          url: "https://techagenz.com/assets/logo.webp",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": postUrl,
      },
      keywords: post.keywords.join(", "),
      articleSection: post.category,
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://techagenz.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blogs",
          item: "https://techagenz.com/blogs",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: postUrl,
        },
      ],
    };

    return {
      meta: [
        { title: post.seo?.title || `${post.title} — Tech Agenz` },
        { name: "description", content: post.seo?.description || post.excerpt },
        { name: "robots", content: wordCount < 400 ? "noindex,follow" : "index,follow" },
        { name: "author", content: post.author },
        { property: "og:title", content: post.seo?.title || post.title },
        { property: "og:description", content: post.seo?.description || post.excerpt },
        { property: "og:url", content: postUrl },
        { property: "og:type", content: "article" },
        { property: "og:image", content: imageUrl },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: post.imageAlt || post.title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.seo?.title || post.title },
        { name: "twitter:description", content: post.seo?.description || post.excerpt },
        { name: "twitter:image", content: imageUrl },
        { name: "twitter:image:alt", content: post.imageAlt || post.title },
      ],
      links: [{ rel: "canonical", href: postUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(articleSchema),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbSchema),
        },
      ],
    };
  },
  component: BlogPostDetail,
});

function BlogPostDetail() {
  const { post, relatedPosts } = Route.useLoaderData();
  const [copied, setCopied] = useState(false);

  const postUrl =
    typeof window !== "undefined" ? window.location.href : `https://techagenz.com/blogs/${post.id}`;
  const shareHashtags = post.hashtags?.map((hashtag) => `#${hashtag}`).join(" ") ?? "";
  const shareText = [post.title, shareHashtags, postUrl].filter(Boolean).join(" ");
  const xHashtags = post.hashtags?.length
    ? `&hashtags=${encodeURIComponent(post.hashtags.join(","))}`
    : "";

  const copyToClipboard = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(postUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header & Breadcrumbs */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-4xl">
            {/* Breadcrumbs Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
            >
              <Link to="/" className="hover:text-brand transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link to="/blogs" className="hover:text-brand transition-colors">
                Blogs
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground/80 line-clamp-1">{post.title}</span>
            </nav>

            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline mb-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to all articles
            </Link>

            {/* Category & Metadata */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{post.category}</span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {post.readTime}
              </span>
            </div>

            {/* Main H1 Title */}
            <h1 className="mt-6 text-3xl leading-tight sm:text-4xl lg:text-5xl">{post.title}</h1>

            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed font-display">
              By <strong className="text-foreground font-semibold">{post.author}</strong> —
              Engineering insights from Tech Agenz.
            </p>

            {/* Social Share Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-border/60 py-3">
              <span className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
                <Share2 className="h-4 w-4" /> Share article
              </span>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://techagenz.com/blogs/${post.id}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://techagenz.com/blogs/${post.id}`)}${xHashtags}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                X / Twitter
              </a>
              <button
                onClick={copyToClipboard}
                className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copied ? "Link copied" : "Copy link"}
              </button>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="relative pb-12">
          <div className="mx-auto max-w-4xl px-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-muted">
              <img
                src={post.image}
                alt={post.imageAlt || post.title}
                title={post.imageAlt || post.title}
                width={1200}
                height={675}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Article Content */}
        <article className="relative pb-20">
          <div className="mx-auto max-w-4xl px-6">
            {/* Key Architectural Takeaways Box */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="mb-10 border-y border-border py-6 sm:py-8">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <BookOpen className="h-4 w-4" /> Key takeaways
                </div>
                <ul className="mt-4 space-y-3 text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {post.keyTakeaways.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 shrink-0 text-brand mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Lead Paragraph */}
            <div className="mb-8 border-l-2 border-border pl-5 text-base font-medium leading-relaxed text-foreground sm:text-lg">
              {post.excerpt}
            </div>

            {/* Body Paragraphs with Headings Support */}
            <div className="space-y-6 text-base leading-relaxed text-muted-foreground font-normal">
              {post.content.map((paragraph, idx) => {
                if (paragraph.startsWith("## ")) {
                  return (
                    <h2
                      key={idx}
                      className="font-display pt-4 pb-1 text-2xl text-foreground sm:text-3xl"
                    >
                      {paragraph.replace(/^##\s+/, "")}
                    </h2>
                  );
                }
                if (paragraph.startsWith("### ")) {
                  return (
                    <h3
                      key={idx}
                      className="font-display pt-2 text-lg font-medium text-foreground sm:text-xl"
                    >
                      {paragraph.replace(/^###\s+/, "")}
                    </h3>
                  );
                }
                if (paragraph.startsWith("- ")) {
                  return (
                    <li
                      key={idx}
                      className="ml-5 list-disc text-foreground/90 pl-1 leading-relaxed"
                    >
                      {paragraph.replace(/^-\s+/, "")}
                    </li>
                  );
                }
                return (
                  <p key={idx} className="leading-relaxed text-foreground/90 text-sm sm:text-base">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Internal Linking Relevant Service Card */}
            <div className="my-12 border-y border-border py-6 sm:py-8">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-medium text-foreground sm:text-2xl">
                    Discuss {post.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                    Discuss a project involving custom software, WhatsApp automation, or ERPNext.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                  <a
                    href="https://wa.me/923394555004?text=Hi%2C%20I%20read%20your%20article%20and%20would%20like%20to%20discuss%20a%20project%20with%20Tech%20Agenz."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border px-5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <MessageSquare className="h-4 w-4" /> Chat on WhatsApp
                  </a>
                  <Link
                    to="/services"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Explore Services <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {post.relatedLinks && post.relatedLinks.length > 0 ? (
              <div className="mt-8 border-t border-border pt-6">
                <h2 className="text-lg font-semibold">Related resources</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {post.relatedLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="text-sm font-medium text-brand underline underline-offset-4"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Search topics */}
            <div className="border-t border-border pt-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Tag className="h-3.5 w-3.5" /> Related topics
              </div>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                {post.keywords.map((kw) => (
                  <li key={kw}>{kw}</li>
                ))}
              </ul>
            </div>

            {post.hashtags && post.hashtags.length > 0 && (
              <div className="mt-5">
                <div className="mb-3 text-xs font-medium text-muted-foreground">Share hashtags</div>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                  {post.hashtags.map((hashtag) => (
                    <span key={hashtag}>#{hashtag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <section className="relative border-t border-border py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl text-foreground sm:text-3xl">More on {post.title}</h2>
                </div>
                <Link
                  to="/blogs"
                  className="hidden items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
                >
                  View all articles <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
                {relatedPosts.map((item) => (
                  <Link
                    key={item.id}
                    to="/blogs/$slug"
                    params={{ slug: item.id }}
                    className="group block border-t border-border"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                        <img
                          src={item.image}
                          alt={item.title}
                          title={item.title}
                          width={600}
                          height={375}
                          loading="lazy"
                          className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
                        />
                      </div>
                      <div className="pt-4">
                        <p className="text-xs text-muted-foreground">{item.category}</p>
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          <Calendar className="h-3 w-3" /> {item.date} · {item.readTime}
                        </div>
                        <h3 className="mt-2 font-display text-base font-bold leading-snug transition-colors group-hover:text-brand line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs text-muted-foreground line-clamp-2">
                          {item.excerpt}
                        </p>
                      </div>
                    </div>
                    <div className="pt-4">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand group-hover:underline">
                        Read article <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Box */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-4xl border-y border-border px-5 py-10 text-center sm:px-8 sm:py-12">
            <h2 className="text-2xl sm:text-3xl">Talk about {post.title}</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
              Tell us about a system, workflow, or integration you are planning.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Discuss a project <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/923394555004?text=Hi%2C%20I%20read%20your%20article%20and%20would%20like%20to%20discuss%20a%20project%20with%20Tech%20Agenz."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default BlogPostDetail;
