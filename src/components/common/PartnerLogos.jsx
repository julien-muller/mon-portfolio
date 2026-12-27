/** Logos officiels des structures qui portent le projet. Fond blanc en thème sombre : ils sont faits pour ça. */
export function PartnerLogos({ partners }) {
  return (
    <ul className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8 rounded-2xl dark:bg-white dark:px-8 dark:py-6">
      {partners.map(({ src, name }) => (
        <li key={src}>
          <img src={src} alt={name} loading="lazy" className="h-12 w-auto max-w-52 object-contain sm:h-14" />
        </li>
      ))}
    </ul>
  )
}
