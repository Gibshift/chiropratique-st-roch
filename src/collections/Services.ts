import type { CollectionConfig } from 'payload'

import { revalidatePath } from 'next/cache'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { authenticated } from '../access/authenticated'
import { clinicRichTextEditor } from '../utilities/clinicRichTextEditor'
import { slugify } from '../utilities/slugify'

// Rafraîchit les pages qui affichent des services après une
// création, une modification ou une suppression dans l'admin.
function revalidateServicePaths(slug?: string | null) {
  revalidatePath('/services')
  revalidatePath('/') // section Services sur l'accueil
  if (slug) revalidatePath(`/services/${slug}`)
}

export const Services: CollectionConfig = {
  slug: 'services',

  labels: {
    singular: 'Service',
    plural: 'Services',
  },

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'isFeatured', 'order'],
    group: 'Clinique',
  },

  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },

  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenu',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Nom du service',
              required: true,
              admin: {
                description: 'Exemple : Chiropratique, Ostéopathie, Massothérapie.',
              },
            },
            {
              name: 'whoIsItFor',
              type: 'richText',
              label: 'Pour qui?',
              editor: clinicRichTextEditor,
              admin: {
                description:
                  "Section optionnelle pour expliquer à qui ce service peut s'adresser. Exemple : douleurs, tensions, prévention, récupération, inconforts.",
                className: 'clinic-rich-text-editor',
              },
            },
            {
              name: 'whatToExpect',
              type: 'richText',
              label: "Déroulement d'une rencontre",
              editor: clinicRichTextEditor,
              admin: {
                description:
                  'Section optionnelle pour expliquer simplement comment peut se dérouler une rencontre.',
                className: 'clinic-rich-text-editor',
              },
            },
            {
              name: 'slug',
              type: 'text',
              label: 'URL du service',
              required: true,
              unique: true,
              admin: {
                description:
                  "Texte utilisé dans l'URL. Exemple : chiropratique, osteopathie, massotherapie.",
              },
            },
            {
              name: 'shortDescription',
              type: 'textarea',
              label: 'Résumé court',
              required: true,
              admin: {
                description: 'Court texte affiché sur les cartes de services et les aperçus.',
              },
            },
            {
              name: 'description',
              type: 'richText',
              label: 'Description complète',
              editor: clinicRichTextEditor,
              admin: {
                description:
                  'Texte complet affiché sur la page individuelle du service. Astuce : pour coller un texte propre depuis Word, Google Docs ou ChatGPT, utilisez Ctrl + Shift + V.',
                className: 'clinic-rich-text-editor',
              },
            },
            {
              name: 'featuredImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Image du service',
              admin: {
                description: 'Image optionnelle utilisée pour représenter ce service.',
              },
            },
          ],
        },
        {
          label: 'Affichage',
          fields: [
            {
              name: 'isFeatured',
              type: 'checkbox',
              label: "Afficher sur la page d'accueil",
              defaultValue: false,
              admin: {
                description: "Active ce service dans la section Services de la page d'accueil.",
              },
            },
            {
              name: 'order',
              type: 'number',
              label: "Ordre d'affichage",
              defaultValue: 0,
              admin: {
                description: 'Plus le chiffre est bas, plus le service apparaît haut dans les listes.',
              },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({ hasGenerateFn: true }),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
  ],

  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.title && !data?.slug) {
          data.slug = slugify(data.title)
        }
        return data
      },
    ],
    afterChange: [
      ({ doc, previousDoc, req: { context } }) => {
        if (!context?.disableRevalidate) {
          revalidateServicePaths(doc?.slug)
          if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
            revalidatePath(`/services/${previousDoc.slug}`)
          }
        }
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req: { context } }) => {
        if (!context?.disableRevalidate) {
          revalidateServicePaths(doc?.slug)
        }
        return doc
      },
    ],
  },
}
