const baseUrl = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");

function tagContent(html, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${escaped}["'][^>]+content=["']([^"']+)["']`, "i"));
  if (match) return match[1];
  const reverse = html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:name|property)=["']${escaped}["']`, "i"));
  return reverse?.[1] || "";
}

function canonicalMatch(html, url) {
  const links = [...html.matchAll(/<link\b[^>]*>/gi)];
  let canonical = "";
  for (const match of links) {
    const tag = match[0];
    if (!/\brel=["']canonical["']/i.test(tag)) continue;
    const href = tag.match(/\bhref=["']([^"']+)["']/i)?.[1];
    if (href) canonical = href;
  }
  if (!canonical) return false;
  let canonicalPath;
  let requestPath;
  try {
    canonicalPath = new URL(canonical).pathname.replace(/\/$/, "");
    requestPath = new URL(url).pathname.replace(/\/$/, "");
  } catch {
    canonicalPath = canonical.replace(/\/$/, "");
    requestPath = url.replace(/\/$/, "");
  }
  return canonicalPath === requestPath;
}

function jsonLdValid(html) {
  const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!blocks.length) return { count: 0, valid: true };
  for (const block of blocks) {
    try {
      JSON.parse(block[1]);
    } catch {
      return { count: blocks.length, valid: false };
    }
  }
  return { count: blocks.length, valid: true };
}

const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
if (!sitemapResponse.ok) {
  console.error(`Sitemap fetch failed: ${sitemapResponse.status}`);
  process.exit(1);
}
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)]
  .map((match) => match[1])
  .map((url) => {
    try {
      const parsed = new URL(url);
      return `${baseUrl}${parsed.pathname}${parsed.search}`;
    } catch {
      return url;
    }
  });

let failed = false;
for (const url of urls) {
  const response = await fetch(url);
  const html = await response.text();
  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const title = titleMatch?.[1] || "";
  const description = tagContent(html, "description");
  const robots = tagContent(html, "robots");
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const canonical = canonicalMatch(html, url);
  const jsonLd = jsonLdValid(html);
  const ok = response.status === 200 && canonical && jsonLd.valid;
  if (!ok) failed = true;
  console.log(
    `${url} status=${response.status} title=${title.length} desc=${description.length} canonical=${canonical} robots=${robots || "(none)"} h1=${h1Count} jsonld=${jsonLd.count}/${jsonLd.valid ? "valid" : "invalid"}`,
  );
}

if (failed) process.exit(1);
