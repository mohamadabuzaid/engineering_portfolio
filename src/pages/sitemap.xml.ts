import type { APIRoute } from "astro";
import { LANGS, PAGE_PATHS, PROJECTS, href } from "../site";

const today = new Date().toISOString().slice(0, 10);

export const GET: APIRoute = ({ site }) => {
  const abs = (h: string) => new URL(h, site).href;
  const paths = [...Object.values(PAGE_PATHS), ...PROJECTS.map((p) => `projects/${p.slug}/`)];
  const urls = paths.flatMap((path) =>
    LANGS.map(({ code }) => {
      const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${abs(href(l.code, path))}"/>`).join("\n");
      return `  <url>
    <loc>${abs(href(code, path))}</loc>
    <lastmod>${today}</lastmod>
${alts}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(href("en", path))}"/>
  </url>`;
    })
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
