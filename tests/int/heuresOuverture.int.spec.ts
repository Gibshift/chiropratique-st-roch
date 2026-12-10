import { describe, expect, it } from 'vitest'

import { normalizeTime, parseDays, parseOpeningHours } from '@/utilities/heuresOuverture'

const S = (d: string) => `https://schema.org/${d}`

describe('heures d’ouverture pour les moteurs', () => {
  it('lit les heures telles qu’écrites sur la page Contact', () => {
    expect(
      parseOpeningHours([
        { day: 'Lundi au Vendredi', hours: '08H - 20H' },
        { day: 'Samedi', hours: 'Fermé (On récupère!)' },
        { day: 'Dimanche', hours: '08H30 - 15H (masso/kin)' },
      ]),
    ).toEqual([
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(S), opens: '08:00', closes: '20:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: [S('Sunday')], opens: '08:30', closes: '15:00' },
    ])
  })

  it('comprend les autres façons d’écrire', () => {
    expect(normalizeTime('8h')).toBe('08:00')
    expect(normalizeTime('20 h 30')).toBe('20:30')
    expect(parseDays('lundi - mercredi')).toEqual(['Monday', 'Tuesday', 'Wednesday'])
    expect(parseDays('Samedi et dimanche')).toEqual(['Saturday', 'Sunday'])
    expect(parseDays('Mardi')).toEqual(['Tuesday'])
    expect(parseOpeningHours([{ day: 'Jeudi', hours: '9h à 17h' }])[0]).toMatchObject({ opens: '09:00', closes: '17:00' })
  })
})
