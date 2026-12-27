import path from "path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
import { staticPages } from "./scripts/static-pages.js"

// Adresse publique du site : partages, plan du site et adresses officielles.
process.env.VITE_SITE_URL ??= "https://julien-muller.github.io/mon-portfolio"

const alias = { "@": path.resolve(__dirname, "./src") }

export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss(), staticPages({ siteUrl: process.env.VITE_SITE_URL, alias })],
  resolve: { alias },
})
