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

// Rafraîchit les pages qui affichent des professionnels après une
// création, une modification ou une suppression dans l'admin.
function revalidateProfessionalPaths(slug?: string | null) {
  revalidatePath('/professionnels')
  revalidatePath('/') // section équipe sur l'accueil
  if (slug) revalidatePath(`/professionnels/${slug}`)
}

export const Professionals: CollectionConfig = {
  slug: 'professionals',

  labels: {
    singular: 'Professionnel',
    plural: 'Professionnels',
  },

  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'isActive', 'isFeatured', 'order'],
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
              name: 'name',
              type: 'text',
              label: 'Nom complet',
              required: true,
              admin: {
                description: 'Nom affiché sur le site.',
              },
            },
            {
              name: 'slug',
              type: 'text',
              label: 'URL du professionnel',
              required: true,
              unique: true,
              admin: {
                description: "Texte utilisé dans l'URL. Exemple : marie-dupont, jean-tremblay.",
              },
            },
            {
              name: 'title',
              type: 'text',
              label: 'Titre professionnel',
              required: true,
              admin: {
                description: 'Exemple : Chiropraticienne, Ostéopathe, Massothérapeute.',
              },
            },
            {
              name: 'shortBio',
              type: 'textarea',
              label: 'Courte bio',
              required: true,
              admin: {
                description: 'Court texte affiché sur les cartes de professionnels et les aperçus.',
              },
            },
            {
              name: 'bio',
              type: 'richText',
              label: 'Biographie',
              editor: clinicRichTextEditor,
              admin: {
                description:
                  'Texte affiché sur la page du professionnel. Astuce : pour coller un texte propre depuis Word, Google Docs ou ChatGPT, utilisez Ctrl + Shift + V.',
                className: 'clinic-rich-text-editor',
              },
            },
            {
              name: 'approach',
              type: 'richText',
              label: 'Approche clinique',
              editor: clinicRichTextEditor,
              admin: {
                description:
                  'Section optionnelle pour présenter son approche, sa façon de travailler ou ses intérêts cliniques. Astuce : pour coller un texte propre depuis Word, Google Docs ou ChatGPT, utilisez Ctrl + Shift + V.',
                className: 'clinic-rich-text-editor',
              },
            },
          ],
        },
        {
          label: 'Photo',
          fields: [
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo du professionnel',
              admin: {
                description: 'Photo utilisée sur la page équipe et sur la page individuelle.',
              },
            },
          ],
        },
        {
          label: 'Services et conditions',
          fields: [
            {
              name: 'relatedServices',
              type: 'relationship',
              relationTo: 'services',
              hasMany: true,
              label: 'Services offerts',
              admin: {
                description: 'Services associés à ce professionnel.',
              },
            },
            {
              name: 'relatedConditions',
              type: 'relationship',
              relationTo: 'conditions',
              hasMany: true,
              label: 'Conditions souvent traitées',
              admin: {
                description:
                  'Conditions que ce professionnel traite souvent ou qui peuvent être liées à sa pratique.',
              },
            },
          ],
        },
        {
          label: 'Affichage',
          fields: [
            {
              name: 'isActive',
              type: 'checkbox',
              label: 'Professionnel actif',
              defaultValue: true,
              admin: {
                description: 'Si désactivé, ce professionnel ne sera pas affiché sur le site.',
              },
            },
            {
              name: 'isFeatured',
              type: 'checkbox',
              label: "Afficher sur la page d'accueil",
              defaultValue: false,
              admin: {
                description: "Active ce professionnel dans la section Équipe de la page d'accueil.",
              },
            },
            {
              name: 'order',
              type: 'number',
              label: "Ordre d'affichage",
              defaultValue: 0,
              admin: {
                description:
                  'Plus le chiffre est bas, plus le professionnel apparaît haut dans les listes.',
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
        if (data?.name && !data?.slug) {
          data.slug = slugify(data.name)
        }
        return data
      },
    ],
    afterChange: [
      ({ doc, previousDoc, req: { context } }) => {
        if (!context?.disableRevalidate) {
          revalidateProfessionalPaths(doc?.slug)
          // Si le slug a changé, rafraîchir aussi l'ancienne URL.
          if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
            revalidatePath(`/professionnels/${previousDoc.slug}`)
          }
        }
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req: { context } }) => {
        if (!context?.disableRevalidate) {
          revalidateProfessionalPaths(doc?.slug)
        }
        return doc
      },
    ],
  },
}
