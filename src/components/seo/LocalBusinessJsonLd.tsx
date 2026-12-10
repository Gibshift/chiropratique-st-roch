import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { getAbsoluteUrl } from '@/utilities/seo'

import { JANE_BASE_URL } from '@/utilities/jane'
import { parseOpeningHours } from '@/utilities/heuresOuverture'
import { ID_CLINIQUE } from '@/components/seo/JsonLd'

const clinicServices = [
  'Chiropratique',
  'Ostéopathie',
  'Massothérapie',
  'Kinésithérapie',
  'Orthothérapie',
]

export async function LocalBusinessJsonLd() {
  const payload = await getPayload({ config: configPromise })

  const siteSettings: any = await payload.findGlobal({
    slug: 'site-settings' as any,
    depth: 0,
  })

  const clinicName = siteSettings?.clinicName || 'Chiropratique St-Roch'
  const janeUrl = siteSettings?.mainJaneUrl || JANE_BASE_URL
  const phone = siteSettings?.phone || '581.742.3808'

  const address = siteSettings?.address || {}

  const streetAddress = address.street || '440 Rue Saint-Joseph E'
  const addressLocality = address.city || 'Québec'
  const addressRegion = address.province || 'QC'
  const postalCode = address.postalCode || 'G1K 7Y1'

  const siteUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

  const sameAs = [
    siteSettings?.socialLinks?.facebook,
    siteSettings?.socialLinks?.instagram,
    siteSettings?.socialLinks?.googleBusiness,
  ].filter(Boolean)

  const openingHoursSpecification = Array.isArray(siteSettings?.openingHours)
    ? parseOpeningHours(siteSettings.openingHours)
    : []

  const jsonLd = {
    '@context': 'https://schema.org',
    // Le type précis de schema.org pour une clinique de chiropratique ; invisible
    // aux visiteurs (le mot « médical » ne paraît jamais dans le texte du site).
    '@type': 'MedicalBusiness',
    '@id': ID_CLINIQUE,
    name: clinicName,
    url: siteUrl,
    image: getAbsoluteUrl('/og-image'),
    logo: getAbsoluteUrl('/logo-st-roch.png'),
    telephone: phone,
    description:
      'Chiropratique St-Roch est une clinique multidisciplinaire située à Québec offrant des soins de chiropratique, d’ostéopathie, de massothérapie, de kinésithérapie et d’orthothérapie.',
    address: {
      '@type': 'PostalAddress',
      streetAddress,
      addressLocality,
      addressRegion,
      postalCode,
      addressCountry: 'CA',
    },
    areaServed: {
      '@type': 'City',
      name: 'Québec',
    },
    priceRange: '$$',
    sameAs,
    openingHoursSpecification,
    makesOffer: clinicServices.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service,
      },
    })),
    potentialAction: {
      '@type': 'ReserveAction',
      target: janeUrl,
      name: 'Prendre rendez-vous',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  )
}