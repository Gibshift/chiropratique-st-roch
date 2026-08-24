import type { CollectionConfig } from 'payload'

import { revalidatePath } from 'next/cache'
import { authenticated } from '../access/authenticated'
import { clinicRichTextEditor } from '../utilities/clinicRichTextEditor'
import { slugify } from '../utilities/slugify'

// Rafraîchit les pages qui affichent des conditions après une
// création, une modification ou une suppression dans l'admin.
function revalidateConditionPaths(slug?: string | null) {
  revalidatePath('/conditions-traitees')
  revalidatePath('/') // section Conditions sur l'accueil
  if (slug) revalidatePath(`/conditions-traitees/${slug}`)
}

export const Conditions: CollectionConfig = {
  slug: 'conditions',

  labels: {
    singular: 'Condition traitée',
    plural: 'Conditions traitées',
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
              label: 'Nom de la condition',
              required: true,
              admin: {
                description: 'Exemple : Douleur lombaire, Sciatique, Douleur cervicale.',
              },
            },
            {
              name: 'slug',
              type: 'text',
              label: 'URL de la condition',
              required: true,
              unique: true,
              admin: {
                description:
                  'Texte utilisé dans l’URL. Exemple : douleur-lombaire, sciatique, douleur-cervicale.',
              },
            },
            {
              name: 'shortDescription',
              type: 'textarea',
              label: 'Résumé court',
              required: true,
              admin: {
                description:
                  'Court texte affiché sur les cartes de conditions et les aperçus.',
              },
            },
              {
                name: 'intro',
                type: 'richText',
                label: 'Texte principal',
                editor: clinicRichTextEditor,
                admin: {
                  description:
                    'Texte principal affiché sur la page individuelle de la condition. Astuce : pour coller un texte propre depuis Word, Google Docs ou ChatGPT, utilisez Ctrl + Shift + V.',
                  className: 'clinic-rich-text-editor',
                },
              },
                    {
                name: 'whenToConsult',
                type: 'richText',
                label: 'Quand consulter?',
                editor: clinicRichTextEditor,
                admin: {
                  description:
                    'Section optionnelle pour expliquer quand il peut être pertinent de consulter. Astuce : pour coller un texte propre depuis Word, Google Docs ou ChatGPT, utilisez Ctrl + Shift + V.',
                  className: 'clinic-rich-text-editor',
                },
              },
            {
              name: 'featuredImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Image de la condition',
              admin: {
                description:
                  'Image optionnelle utilisée pour représenter cette condition.',
              },
            },
          ],
        },
        {
          label: 'Symptômes',
          fields: [
            {
              name: 'commonSymptoms',
              type: 'array',
              label: 'Symptômes fréquents',
              labels: {
                singular: 'Symptôme',
                plural: 'Symptômes',
              },
              admin: {
                description:
                  'Liste courte de symptômes fréquents associés à cette condition.',
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'symptom',
                  type: 'text',
                  label: 'Symptôme',
                  required: true,
                },
              ],
            },
          ],
        },
        {
            label: 'Relations',
            fields: [
              {
                name: 'relatedPost',
                type: 'relationship',
                relationTo: 'posts',
                hasMany: false,
                label: 'Article de blogue lié',
                admin: {
                  description:
                    'Article de blogue associé à cette condition. Le clic sur la condition mènera directement à cet article.',
                },
              },
              {
                name: 'relatedServices',
                type: 'relationship',
                relationTo: 'services',
                hasMany: true,
                label: 'Services liés',
                admin: {
                  description:
                    'Services de la clinique qui peuvent être liés à cette condition.',
                },
              },
              {
                name: 'relatedProfessionals',
                type: 'relationship',
                relationTo: 'professionals',
                hasMany: true,
                label: 'Professionnels liés',
                admin: {
                  description:
                    'Professionnels à afficher sur la page de cette condition.',
                },
              },
            ],
          },
        {
          label: 'Affichage',
          fields: [
            {
              name: 'categorie',
              type: 'select',
              label: 'Catégorie',
              admin: {
                description: 'Catégorie de la condition pour le regroupement sur la page Conditions traitées.',
              },
              options: [
                { label: 'Membres inférieurs', value: 'membres-inferieurs' },
                { label: 'Membres supérieurs', value: 'membres-superieurs' },
                { label: 'Dos et sacrum', value: 'dos-sacrum' },
                { label: 'Tête et cou', value: 'tete-cou' },
                { label: 'Mâchoire', value: 'machoire' },
              ],
            },
            {
              name: 'isFeatured',
              type: 'checkbox',
              label: 'Afficher sur la page d’accueil',
              defaultValue: false,
              admin: {
                description:
                  'Active cette condition dans la section Conditions traitées de la page d’accueil.',
              },
            },
            {
              name: 'order',
              type: 'number',
              label: 'Ordre d’affichage',
              defaultValue: 0,
              admin: {
                description:
                  'Plus le chiffre est bas, plus la condition apparaît haut dans les listes.',
              },
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'seo',
              type: 'group',
              label: 'Référencement SEO',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Titre SEO',
                  admin: {
                    description:
                      'Titre affiché dans Google. Si vide, le nom de la condition sera utilisé.',
                  },
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description SEO',
                  admin: {
                    description:
                      'Courte description pour Google. Idéalement environ 150 à 160 caractères.',
                  },
                },
              ],
            },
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
          revalidateConditionPaths(doc?.slug)
          if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
            revalidatePath(`/conditions-traitees/${previousDoc.slug}`)
          }
        }
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req: { context } }) => {
        if (!context?.disableRevalidate) {
          revalidateConditionPaths(doc?.slug)
        }
        return doc
      },
    ],
  },
}