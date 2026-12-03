import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Calendar, Clock, ArrowUpRight, Search } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { blogCategories, filterBlogPosts, loadBlogPosts } from "@/content";

export const Route = createFileRoute("/blogs/")({
  loader: async () => ({ posts: await loadBlogPosts() }),
  head: () => ({
    meta: [
      {
        title: "Tech Agenz Blog — AI Engineering & Custom Software Development in Pakistan",
      },
      {
        name: "description",
        content:
          "Authoritative engineering insights on AI software house services, custom software development in Pakistan, ERPNext implementation, WhatsApp business automation, and enterprise web architectures.",
      },
      {
        name: "keywords",
        content:
          "Software House in Pakistan, AI Software House, Custom Software Development Pakistan, ERPNext Implementation, WhatsApp Automation for Business, AI Chatbot Development, Web Development Company Pakistan, Offshore Software Development, Dedicated Engineering Teams",
      },
      {
        property: "og:title",
        content: "Tech Agenz Blog — Software Engineering & AI Automation Insights",
      },
      {
        property: "og:description",
        content:
          "Practical blueprints, architectural deep dives, and production case studies for businesses scaling with modern AI, custom software, and ERPNext.",
      },
      { property: "og:url", content: "https://techagenz.com/blogs" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://techagenz.com/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Tech Agenz Blog — AI Engineering & Custom Software Development Insights",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Tech Agenz Blog — Software Engineering & AI Automation Insights",
      },
      {
        name: "twitter:description",
        content:
          "Practical blueprints, architectural deep dives, and production case studies for businesses scaling with modern AI, custom software, and ERPNext.",
      },
      { name: "twitter:image", content: "https://techagenz.com/og-image.jpg" },
      {
        name: "twitter:image:alt",
        content: "Tech Agenz Blog — AI Engineering & Custom Software Development Insights",
      },
      { name: "twitter:site", content: "@techagenz" },
    ],
    links: [{ rel: "canonical", href: "https://techagenz.com/blogs" }],
  }),
  component: BlogsIndexPage,
});

function BlogsIndexPage() {
  const { posts } = Route.useLoaderData();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return filterBlogPosts(posts, activeCategory, searchQuery);
  }, [posts, activeCategory, searchQuery]);

  const featuredPost = useMemo(() => {
    return posts.find((p) => p.featured) || posts[0];
  }, [posts]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <WhatsAppButton />
      <Nav />

      <main id="main-content" tabIndex={-1}>
        {/* Hero Header */}
        <section className="px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <div className="mx-auto max-w-5xl text-center">
            <Breadcrumbs
              items={[{ label: "Blog", to: "/blogs" }]}
              className="mb-6 justify-center"
            />
            <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
              Software engineering and AI articles
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              Technical guides and practical notes on custom software, AI automation, and ERPNext.
            </p>
          </div>
        </section>

        {/* Search & Category Filter */}
        <section className="relative pb-8">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
              {/* Categories */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {blogCategories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-10 rounded-md border px-4 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full max-w-xs">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search articles"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-md border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Showing <strong className="text-foreground">{filteredPosts.length}</strong>{" "}
                {filteredPosts.length === 1 ? "article" : "articles"}
              </span>
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-brand hover:underline">
                  Clear search
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Featured Blog Banner */}
        {activeCategory === "All" && !searchQuery && featuredPost && (
          <section className="relative pb-12">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <article className="border-y border-border py-8">
                <div className="col-span-full grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
                  {/* Featured Image */}
                  <div className="relative h-64 sm:h-80 lg:h-full w-full overflow-hidden bg-slate-950">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      width={1200}
                      height={800}
                      onError={(e) => {
                        e.currentTarget.src = "/blog-images/ai-software-house-pakistan.webp";
                      }}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Featured Content */}
                  <div className="p-6 sm:p-10 lg:p-12">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{featuredPost.category}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl lg:text-4xl leading-tight">
                      <Link
                        to="/blogs/$slug"
                        params={{ slug: featuredPost.id }}
                        className="hover:text-brand transition-colors"
                      >
                        {featuredPost.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {featuredPost.excerpt}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Link
                        to="/blogs/$slug"
                        params={{ slug: featuredPost.id }}
                        className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        Read full article <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <span className="text-xs text-muted-foreground">
                        By {featuredPost.author}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>
        )}

        {/* Blog Cards Grid */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col justify-between border-t border-border"
                >
                  <div>
                    {/* Picture Banner with Category Badge */}
                    <Link
                      to="/blogs/$slug"
                      params={{ slug: post.id }}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/blog-images/ai-software-house-pakistan.webp";
                        }}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    {/* Card Content */}
                    <div className="pt-4">
                      <p className="text-xs text-muted-foreground">{post.category}</p>
                      <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-bold leading-snug transition-colors group-hover:text-brand line-clamp-2">
                        <Link
                          to="/blogs/$slug"
                          params={{ slug: post.id }}
                          className="hover:text-brand transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 text-sm leading-6 text-muted-foreground line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer with real Link */}
                  <div className="pt-4">
                    <Link
                      to="/blogs/$slug"
                      params={{ slug: post.id }}
                      className="inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-medium text-foreground transition-colors hover:text-brand"
                    >
                      <span>Read article</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">
                  No articles match &ldquo;{searchQuery}&rdquo; in {activeCategory}.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-4 text-xs font-medium text-brand hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default BlogsIndexPage;
