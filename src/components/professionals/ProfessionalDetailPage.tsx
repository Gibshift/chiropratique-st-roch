import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import { getAbsoluteUrl } from '@/utilities/seo'
import { ID_CLINIQUE, JsonLd } from '@/components/seo/JsonLd'
import RichText from '@/components/RichText'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GeometricShapes } from '@/components/ui/GeometricShapes'
import { RevealOnView } from '@/components/ui/RevealOnView'

type Props = {
  slug: string
}

const JANE_STAFF_URLS: Record<string, string> = {
  'andreanne':       'https://chiropratiquestroch.janeapp.com/#/staff_member/2',
  'lisanne':         'https://chiropratiquestroch.janeapp.com/#/staff_member/5',
  'alexandrepacaud': 'https://chiropratiquestroch.janeapp.com/#/staff_member/4',
  'franche':         'https://chiropratiquestroch.janeapp.com/#/staff_member/22',
  'lyssa':           'https://chiropratiquestroch.janeapp.com/#/staff_member/24',
}

function getJaneStaffUrl(name: string): string | null {
  const normalized = name
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '')
  for (const [key, url] of Object.entries(JANE_STAFF_URLS)) {
    if (normalized.includes(key)) return url
  }
  return null
}

export async function ProfessionalDetailPage({ slug }: Props) {
  const payload = await getPayload({ config: configPromise })

  const professionalResult = await payload.find({
    collection: 'professionals' as any,
    limit: 1,
    depth: 1,
    where: {
      slug: { equals: slug },
      isActive: { equals: true },
    },
  })

  const professional: any = professionalResult.docs[0]
  if (!professional) notFound()

  const photoUrl =
    professional.photo &&
    typeof professional.photo === 'object' &&
    'url' in professional.photo
      ? professional.photo.url
      : null

  const nameFirst = professional.name.charAt(0)
  const nameRest = professional.name.slice(1)
  const janeUrl = getJaneStaffUrl(professional.name)

  return (
    <main className="relative bg-white text-zinc-950">
      {/* LA PERSONNE, POUR GOOGLE ET LES IA (2026-12-10) : son titre, sa clinique. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: professional.name,
          jobTitle: professional.title || undefined,
          description: professional.shortBio || undefined,
          url: getAbsoluteUrl(`/professionnels/${professional.slug}`),
          image: photoUrl ? getAbsoluteUrl(photoUrl) : undefined,
          worksFor: { '@type': 'LocalBusiness', '@id': ID_CLINIQUE, name: 'Chiropratique St-Roch' },
          workLocation: { '@type': 'LocalBusiness', '@id': ID_CLINIQUE },
        }}
      />
      <GeometricShapes animate />

      {/* ─── Section 1 — Hero ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-0 lg:pt-48">
        <div>
          <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8">

            <div className="hero-pas" style={{ '--pas': 0 } as React.CSSProperties}>
              <Breadcrumb crumbs={[
                { label: 'Professionnels', href: '/professionnels' },
                { label: professional.name },
              ]} />
            </div>

            <div className="mt-12 mb-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="hero-pas font-[var(--font-barlow-condensed)] text-[clamp(2rem,7vw,4.5rem)] font-medium uppercase leading-[1.05] text-zinc-950 break-words" style={{ '--pas': 1 } as React.CSSProperties}>
                  <span className="text-red-600">{nameFirst}</span>{nameRest}
                </h1>
              </div>

              <div className="hero-trait-v hidden lg:block w-[1px] h-24 flex-shrink-0 self-center bg-red-600" style={{ '--pas': 2 } as React.CSSProperties} />

              <div className="lg:max-w-[38%]">
                <p className="hero-pas text-[0.72rem] font-medium uppercase tracking-[0.12em] text-red-600" style={{ '--pas': 3 } as React.CSSProperties}>
                  {professional.title || 'Professionnel'}
                </p>
                {professional.shortBio && (
                  <p className="hero-pas mt-3 text-[1rem] leading-7 text-zinc-800" style={{ '--pas': 4 } as React.CSSProperties}>{professional.shortBio}</p>
                )}
                {janeUrl && (
                  <a
                    href={janeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ '--pas': 5 } as React.CSSProperties}
                    className="hero-pas btn-lift group mt-6 inline-flex min-h-[46px] items-center gap-2 border border-red-600 bg-red-600 px-4 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-white hover:text-red-600"
                  >
                    <span className="whitespace-nowrap">Prendre rendez-vous avec moi</span>
                    <svg aria-hidden="true" viewBox="0 0 44 10" className="h-2.5 w-8 transition duration-200 group-hover:translate-x-1">
                      <path d="M1 5H40M35 1L40 5L35 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
                    </svg>
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Section 2 — Contenu (bio + sidebar) ────────────────────── */}
      <section className="relative z-10 mx-auto max-w-[1200px] px-6 pb-12 lg:px-8 lg:pb-24">
        <div className="border-t border-zinc-400 pt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
        <article className="min-w-0">
          {professional.bio ? (
            <RichText data={professional.bio} enableGutter={false} />
          ) : (
            <p className="text-[1rem] leading-7 text-zinc-500">
              La biographie complète de ce professionnel pourra être ajoutée dans l&apos;admin.
            </p>
          )}

          {professional.relatedConditions?.length > 0 && (
            <div className="mt-12">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-zinc-400">Conditions souvent traitées</p>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {professional.relatedConditions.map((condition: any) => (
                  <a
                    key={condition.id}
                    href="/conditions-traitees"
                    data-reveal=""
                    className="apparait carte-lift border border-zinc-400 bg-white p-5 font-semibold transition hover:border-zinc-950 hover:text-red-600"
                  >
                    {condition.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>

        <aside className="mt-12 flex flex-col gap-6 max-w-[400px] lg:max-w-none lg:mt-2 lg:sticky lg:top-28 lg:self-start">
          {photoUrl && (
            <div className="overflow-hidden border border-zinc-400">
              <img
                src={photoUrl}
                alt={professional.name}
                width={340}
                height={420}
                className="w-full object-cover object-top"
              />
            </div>
          )}

          <div data-reveal="" className="apparait border border-zinc-400 bg-white p-6">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.12em] text-zinc-950">Services</p>
            <p className="mt-2 text-[0.9rem] leading-6 text-zinc-700">
              Découvrez l&apos;ensemble des soins offerts à la clinique.
            </p>
            <a href="/services" className="group mt-4 inline-block text-[1rem] font-semibold text-red-600 hover:text-zinc-950 transition">
              Voir nos services <span className="fleche-pousse inline-block">→</span>
            </a>
          </div>

          <div data-reveal="" className="apparait border border-zinc-400 bg-white p-6">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.12em] text-zinc-950">Blogue</p>
            <p className="mt-2 text-[0.9rem] leading-6 text-zinc-700">
              Des articles simples pour mieux comprendre votre santé.
            </p>
            <a href="/blogue" className="group mt-4 inline-block text-[1rem] font-semibold text-red-600 hover:text-zinc-950 transition">
              Voir nos articles <span className="fleche-pousse inline-block">→</span>
            </a>
          </div>


        </aside>
        </div>
        <RevealOnView />
      </section>
    </main>
  )
}
