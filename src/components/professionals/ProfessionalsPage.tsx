import configPromise from '@payload-config'
import { getPayload } from 'payload'
import Image from 'next/image'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { GeometricShapes } from '@/components/ui/GeometricShapes'

import { JANE_BASE_URL } from '@/utilities/jane'

function getDesktopCols(count: number) {
  const map: Record<number, string> = {
    1: 'lg:grid-cols-1',
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
    6: 'lg:grid-cols-6',
  }
  return map[count] ?? 'lg:grid-cols-4'
}

export async function ProfessionalsPage() {
  const payload = await getPayload({ config: configPromise })

  const professionals = await payload.find({
    collection: 'professionals' as any,
    limit: 100,
    depth: 1,
    sort: 'order',
    where: { isActive: { equals: true } },
  })

  const count = professionals.docs.length

  return (
    <main className="relative bg-white text-zinc-950 isolate">
      <GeometricShapes animate />

      {/* ─── Section 1 — Hero ─────────────────────────────────────────── */}
      <section className="bg-white pt-36 pb-16 lg:pt-40 lg:pb-20">
        <div>
          <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] lg:min-h-[360px]">

              {/* Gauche — message + actions (cascade au chargement) */}
              <div className="flex flex-col justify-center py-8 lg:py-12 lg:pr-16">
                <p className="hero-pas text-[0.72rem] font-medium uppercase tracking-[0.12em] text-red-600" style={{ '--pas': 0 } as React.CSSProperties}>Professionnels</p>
                <h1 className="hero-pas mt-4 font-[var(--font-barlow-condensed)] text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium uppercase leading-[1.0] text-zinc-950" style={{ '--pas': 1 } as React.CSSProperties}>
                  À votre<br />disposition.
                </h1>
                <div className="hero-trait mt-6 h-[2px] w-14 bg-red-600" style={{ '--pas': 2 } as React.CSSProperties} />
                <p className="hero-pas mt-6 max-w-[380px] text-[1rem] leading-7 text-zinc-800" style={{ '--pas': 3 } as React.CSSProperties}>
                  Chaque professionnel apporte une expertise distincte. Découvrez leur approche et trouvez celui qui vous correspond.
                </p>
                <div className="hero-pas mt-8 flex flex-wrap items-center gap-3" style={{ '--pas': 4 } as React.CSSProperties}>
                  <a
                    href={JANE_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lift group inline-flex min-h-[46px] items-center gap-3 border border-red-600 bg-red-600 px-6 text-[12px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-red-600"
                  >
                    <span className="whitespace-nowrap">Prendre rendez-vous</span>
                    <svg aria-hidden="true" viewBox="0 0 44 10" className="h-2.5 w-8 flex-shrink-0 transition duration-200 group-hover:translate-x-1">
                      <path d="M1 5H40M35 1L40 5L35 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
                    </svg>
                  </a>
                  <a
                    href="#equipe-grid"
                    className="btn-lift inline-flex min-h-[46px] items-center border border-red-600 px-6 text-[12px] font-bold uppercase tracking-[0.16em] text-red-600 transition hover:bg-red-600 hover:text-white whitespace-nowrap"
                  >
                    Voir l&apos;équipe ↓
                  </a>
                </div>
              </div>

              {/* Droite — photo (visible tout de suite, glisse en place) + liens rapides en cascade */}
              <div className="hidden lg:flex relative overflow-hidden bg-white">

                <div className="absolute top-10 bottom-0 left-0 right-[300px] lg:right-[260px] xl:right-[300px]">
                  <Image
                    src="/assets/equipe-stroch-droite.png"
                    alt="Équipe de professionnels de la clinique Chiropratique St-Roch"
                    fill
                    sizes="400px"
                    className="hero-glisse object-contain object-bottom pointer-events-none"
                    priority
                  />
                  <div className="absolute inset-0 bg-white/20 pointer-events-none" />
                </div>

                <div className="relative z-10 ml-auto flex w-[360px] flex-col justify-center gap-2 self-stretch px-4 py-6">
                  {professionals.docs.map((professional: any, idx: number) => (
                    <a
                      key={professional.id}
                      href={`/professionnels/${professional.slug}`}
                      style={{ '--pas': 2 + idx * 0.5 } as React.CSSProperties}
                      className="hero-pas group flex items-center justify-between border border-zinc-200 bg-white px-4 py-2 transition hover:border-zinc-400 hover:bg-zinc-50"
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate font-[var(--font-barlow-condensed)] text-[1rem] font-medium uppercase tracking-[0.01em] transition">
                          <span className="text-red-600">{professional.name.charAt(0)}</span>
                          <span className="text-zinc-700 group-hover:text-red-600">{professional.name.slice(1)}</span>
                        </span>
                        {professional.title && (
                          <span className="truncate text-[0.72rem] font-medium uppercase tracking-[0.06em] text-zinc-400">
                            {professional.title}
                          </span>
                        )}
                      </span>
                      <svg aria-hidden="true" viewBox="0 0 44 10" className="h-2.5 w-9 flex-shrink-0 text-red-600 transition duration-200 group-hover:translate-x-0.5">
                        <path d="M1 5H40M35 1L40 5L35 9" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" strokeLinejoin="miter" />
                      </svg>
                    </a>
                  ))}
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 2 — Grille de l'équipe ──────────────────────────── */}
      {count > 0 && (
        <section id="equipe-grid" className="relative z-10 -mt-4 bg-zinc-50 py-10 lg:py-20 shadow-[0_-12px_32px_rgba(0,0,0,0.14)]">
          <ScrollReveal>
            <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8">

              <div className="mb-10 border-b border-zinc-200 pb-6">
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-red-600">
                  Notre équipe
                </p>
                <p className="mt-1 font-[var(--font-barlow-condensed)] text-[clamp(1.4rem,2.5vw,2rem)] font-medium uppercase leading-tight text-zinc-950">
                  Une équipe multidisciplinaire.
                </p>
              </div>

              <div className={`grid grid-cols-2 gap-2 sm:grid-cols-3 ${getDesktopCols(count)}`}>
                {professionals.docs.map((professional: any, idx: number) => {
                  const photoUrl =
                    professional.photo &&
                    typeof professional.photo === 'object' &&
                    'url' in professional.photo
                      ? professional.photo.url
                      : null

                  return (
                    <a
                      key={professional.id}
                      href={`/professionnels/${professional.slug}`}
                      className="sr-item carte-lift group flex flex-col overflow-hidden border border-zinc-200 bg-white transition hover:border-zinc-400 hover:bg-zinc-50"
                      style={{ '--i': idx, '--cs-dy': '30px' } as React.CSSProperties}
                    >
                      {photoUrl ? (
                        <div className="relative aspect-[3/4] w-full overflow-hidden">
                          <Image
                            src={photoUrl}
                            alt={professional.name}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="carte-zoom object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-[3/4] items-center justify-center bg-zinc-100">
                          <span className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Photo à venir</span>
                        </div>
                      )}
                      <div className="flex flex-1 flex-col border-t border-zinc-200 p-4">
                        <h2 className="font-[var(--font-barlow-condensed)] text-[1rem] font-medium uppercase leading-tight tracking-[0.02em] text-zinc-950">
                          {professional.name.split(' ')[0]}<br />
                          {professional.name.split(' ').slice(1).join(' ')}
                        </h2>
                        <p className="mt-1 text-[0.75rem] font-medium uppercase tracking-[0.06em] text-zinc-500">
                          {professional.title}
                        </p>
                        <span className="mt-auto pt-4 inline-flex items-center gap-1.5 whitespace-nowrap text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-red-600 transition group-hover:gap-2.5">
                          Voir le profil
                          <svg aria-hidden="true" viewBox="0 0 44 10" className="h-2 w-7 flex-shrink-0 transition duration-200 group-hover:translate-x-0.5">
                            <path d="M1 5H40M35 1L40 5L35 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
                          </svg>
                        </span>
                      </div>
                    </a>
                  )
                })}
              </div>

            </div>
          </ScrollReveal>
        </section>
      )}

      {/* ─── Section 3 — CTA bas ──────────────────────────────────────── */}
      <section className="relative z-20 -mt-4 bg-white py-10 lg:py-20 shadow-[0_-12px_32px_rgba(0,0,0,0.14)]">
        <ScrollReveal>
          <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8">

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="sr-item flex flex-col justify-between bg-white px-8 py-8 border border-zinc-200" style={{ '--i': 0 } as React.CSSProperties}>
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-red-600">
                  Prêt à consulter?
                </p>
                <p className="mt-4 font-[var(--font-barlow-condensed)] text-[clamp(1.2rem,2vw,1.6rem)] font-medium uppercase leading-tight text-zinc-950">
                  Prenez rendez-vous directement en ligne avec le professionnel de votre choix.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={JANE_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lift group inline-flex min-h-[46px] items-center gap-3 border border-red-600 bg-red-600 px-6 text-[12px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-red-600"
                  >
                    <span>Prendre rendez-vous</span>
                    <svg aria-hidden="true" viewBox="0 0 44 10" className="h-2.5 w-8 transition duration-200 group-hover:translate-x-1">
                      <path d="M1 5H40M35 1L40 5L35 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
                    </svg>
                  </a>
                  <a
                    href="/contact"
                    className="btn-lift inline-flex min-h-[46px] items-center border border-red-600 px-6 text-[12px] font-bold uppercase tracking-[0.16em] text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    Nous contacter
                  </a>
                </div>
              </div>

              <div className="sr-item flex flex-col justify-between bg-zinc-900 px-8 py-8" style={{ '--i': 1 } as React.CSSProperties}>
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-red-400">
                  Pas sûr quel soin choisir?
                </p>
                <p className="mt-4 font-[var(--font-barlow-condensed)] text-[clamp(1.2rem,2vw,1.6rem)] font-medium uppercase leading-tight text-zinc-200">
                  Découvrez nos cinq disciplines et trouvez celle qui correspond à votre situation.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="/services"
                    className="group inline-flex min-h-[46px] items-center gap-3 border border-red-400 px-6 text-[12px] font-bold uppercase tracking-[0.16em] text-red-400 transition hover:bg-white hover:border-white hover:text-red-600"
                  >
                    <span>Explorer les services</span>
                    <svg aria-hidden="true" viewBox="0 0 44 10" className="h-2.5 w-8 flex-shrink-0 transition duration-200 group-hover:translate-x-1">
                      <path d="M1 5H40M35 1L40 5L35 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
                    </svg>
                  </a>
                </div>
              </div>

            </div>

          </div>
        </ScrollReveal>
      </section>

    </main>
  )
}
