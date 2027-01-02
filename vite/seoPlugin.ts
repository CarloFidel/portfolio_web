import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Plugin } from "vite";

// Dirección pública de la web: al cambiar de dominio, actualizarla aquí, en index.html y en robots.txt
const SITE = "https://portfolio-web-pi-swart.vercel.app";

type Copy = { detail: string; alt: string };

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

// Los buscadores y las redes sociales no ejecutan (o no siempre) el JavaScript:
// al compilar se escribe un HTML por página con su título y descripción, y el sitemap
export const seoPlugin = (): Plugin => {
  let outDir = "";
  return {
    name: "seo-pages",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(join(outDir, "index.html"), "utf-8");
      const projects: Record<string, Copy> = JSON.parse(readFileSync("src/locales/en.json", "utf-8")).projects;
      const pages = [
        { path: "/works", title: "Works — Carlo Fidel", description: "Film, documentary, short film and video game scores by composer Carlo Fidel." },
        ...Object.entries(projects).map(([id, copy]) => ({
          path: `/works/${id}`,
          title: `${copy.alt.replace(/ poster$/, "")} — Carlo Fidel`,
          description: copy.detail,
        })),
      ];

      for (const page of pages) {
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
          .replace(/((?:name="description"|property="og:title"|property="og:description") content=")[^"]*(")/g, (_, start, end) =>
            start + escape(start.includes("og:title") ? page.title : page.description) + end)
          .replace(/(rel="canonical" href=")[^"]*(")/, `$1${SITE}${page.path}$2`)
          .replace(/(property="og:url" content=")[^"]*(")/, `$1${SITE}${page.path}$2`);
        mkdirSync(join(outDir, page.path), { recursive: true });
        writeFileSync(join(outDir, page.path, "index.html"), html);
      }

      const urls = ["/", ...pages.map((page) => page.path)].map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join("\n");
      writeFileSync(join(outDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
};
