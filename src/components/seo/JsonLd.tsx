/**
 * UN BLOC DE DONNÉES STRUCTURÉES (schema.org) pour Google et les IA.
 * Jamais de type « médical » (Alexandre, 2026-12-10) : Article, BlogPosting,
 * Person, LocalBusiness.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // « < » échappé : un titre ne peut pas fermer la balise.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }}
    />
  )
}

/** L'identifiant de la clinique, le même que dans LocalBusinessJsonLd. */
export const ID_CLINIQUE = 'https://www.chiropratiquestroch.com/#localbusiness'
