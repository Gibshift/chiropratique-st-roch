const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** « 08H », « 8h30 », « 20 h » → « 08:00 », « 08:30 », « 20:00 ». */
export function normalizeTime(value: string): string | null {
  const match = value.match(/(\d{1,2})\s*[hH:]\s*(\d{2})?/)
  if (!match?.[1]) return null
  const heures = Number(match[1])
  const minutes = match[2] ? Number(match[2]) : 0
  if (heures > 24 || minutes > 59) return null
  return `${String(heures).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

/** « Lundi au Vendredi », « lundi - vendredi », « Samedi et dimanche », « Mardi » → jours schema.org. */
export function parseDays(value: string): string[] {
  const texte = value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
  // Dans l'ordre du texte.
  const trouves = JOURS.filter((j) => texte.includes(j)).sort((a, b) => texte.indexOf(a) - texte.indexOf(b))
  const [premier, second] = trouves
  if (trouves.length === 2 && premier && second) {
    const entre = texte.slice(texte.indexOf(premier) + premier.length, texte.indexOf(second))
    // Une plage (« au », « à », « - ») : du premier jour au second.
    if (/\b(au|a)\b|-|–/.test(entre)) {
      const jours: string[] = []
      const fin = JOURS.indexOf(second)
      for (let i = JOURS.indexOf(premier); ; i = (i + 1) % 7) {
        jours.push(DAYS[i]!)
        if (i === fin) break
      }
      return jours
    }
  }
  return trouves.map((j) => DAYS[JOURS.indexOf(j)]!)
}

/**
 * LES HEURES DU RÉGLAGE DU SITE, POUR GOOGLE ET LES IA. Avant (2026-12-10),
 * « Lundi au Vendredi » n'était pas compris : seules les heures du dimanche
 * partaient, et les moteurs lisaient une clinique ouverte le dimanche seulement.
 */
export function parseOpeningHours(openingHours: any[]) {
  return openingHours
    .map((item) => {
      const day = typeof item?.day === 'string' ? item.day : ''
      const hours = typeof item?.hours === 'string' ? item.hours : ''
      if (!day || !hours || hours.toLowerCase().includes('ferm')) return null
      const [openPart, closePart] = hours.split(/\s+à\s+|\s*[-–]\s*/)
      if (!openPart || !closePart) return null
      const opens = normalizeTime(openPart)
      const closes = normalizeTime(closePart)
      const jours = parseDays(day)
      if (!opens || !closes || jours.length === 0) return null
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: jours.map((d) => `https://schema.org/${d}`),
        opens,
        closes,
      }
    })
    .filter(Boolean)
}
