const base = "http://127.0.0.1:3100";
const paths = [
  "/",
  "/services",
  "/contact",
  "/insights",
  "/work",
  "/careers",
  "/faq",
];

const routes = [];

for (const path of paths) {
  const response = await fetch(base + path);
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    routes.push({ path, status: response.status, html: false });
    continue;
  }
  const html = await response.text();
  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i);
  routes.push({
    path,
    status: response.status,
    title: titleMatch ? titleMatch[1].trim() : "",
    hasDescription: /<meta[^>]+name=["']description["']/i.test(html),
    hasCanonical: Boolean(canonicalMatch),
    hasOpenGraph: /<meta[^>]+property=["']og:title["']/i.test(html),
    hasTwitter: /<meta[^>]+name=["']twitter:title["']/i.test(html),
    structuredDataCount: (html.match(/application\/ld\+json/g) || []).length,
  });
}

const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const robots = await (await fetch(base + "/robots.txt")).text();

console.log(
  JSON.stringify(
    {
      routes,
      sitemapLocCount: (sitemap.match(/<loc>/g) || []).length,
      robots,
    },
    null,
    2,
  ),
);
