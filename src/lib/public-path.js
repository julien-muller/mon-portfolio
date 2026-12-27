/** Adresse d'un fichier de `public/`, que le site soit servi à la racine ou dans un sous-dossier (GitHub Pages). */
export const publicPath = (file) => `${import.meta.env.BASE_URL}${file}`
