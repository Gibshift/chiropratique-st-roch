/**
 * UN BLOC DE DONNÉES STRUCTURÉES (schema.org) pour Google et les IA,
 * invisible aux visiteurs.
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
