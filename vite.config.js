import { copyFileSync, mkdirSync, readdirSync } from "node:fs"
import path from "path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

// Adresse du site, utilisée pour l'image de partage. Fournie par la CI, vide en local.
process.env.VITE_SITE_URL ??= ""

/**
 * GitHub Pages ne connaît que les fichiers : une copie de index.html par page projet permet
 * de les ouvrir directement, et 404.html rend la main au routeur pour les autres adresses.
 */
function staticRoutes() {
  let outDir
  return {
    name: "static-routes",
    apply: "build",
    configResolved: (config) => {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle: () => {
      const index = path.join(outDir, "index.html")
      const pages = readdirSync("src/data/projects")
        .filter((file) => !["index.js", "others.js"].includes(file))
        .map((file) => `projets/${path.parse(file).name}`)
      mkdirSync(path.join(outDir, "projets"), { recursive: true })
      for (const page of [...pages, "404"]) copyFileSync(index, path.join(outDir, `${page}.html`))
    },
  }
}

export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss(), staticRoutes()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
})
