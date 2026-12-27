import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { runnerImport } from "vite"

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")

const setMeta = (html, key, value) =>
  html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`), (_, start) => start + escape(value))

function renderPage(template, page, siteUrl, person) {
  const url = siteUrl + page.path
  let html = template.replace(/<title>.*<\/title>/, () => `<title>${escape(page.title)}</title>`)
  html = setMeta(html, "description", page.description)
  html = setMeta(html, "og:title", page.title)
  html = setMeta(html, "og:description", page.description)
  const head = [`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`]
  if (page.path === "/") {
    const data = JSON.stringify({ ...person, url, image: `${siteUrl}/photo.webp` }).replaceAll("<", "\\u003c")
    head.push(`<script type="application/ld+json">${data}</script>`)
  }
  return html.replace("</head>", () => `  ${head.join("\n    ")}\n  </head>`)
}

/**
 * GitHub Pages ne sert que des fichiers. Après le build, on écrit donc un HTML par page
 * (titre, description et adresse propres, pour Google et les partages), le plan du site,
 * et 404.html, qui rend la main au routeur pour les autres adresses.
 */
export function staticPages({ siteUrl, alias }) {
  let outDir
  return {
    name: "static-pages",
    apply: "build",
    configResolved: (config) => {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle: async () => {
      const { module } = await runnerImport("/src/data/seo.js", { configFile: false, resolve: { alias }, logLevel: "error" })
      const template = readFileSync(path.join(outDir, "index.html"), "utf8")
      writeFileSync(path.join(outDir, "404.html"), template)

      for (const page of module.PAGES) {
        const file = path.join(outDir, page.path === "/" ? "index.html" : `${page.path}.html`)
        mkdirSync(path.dirname(file), { recursive: true })
        writeFileSync(file, renderPage(template, page, siteUrl, module.PERSON))
      }

      const urls = module.PAGES.map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`).join("\n")
      writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}
