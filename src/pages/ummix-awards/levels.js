import { cityLabel, CITY_SLUGS } from './contestants.js'

export const STATE_LEVEL = 'goias'
export const NATIONAL_LEVEL = 'nacional'

const LABELS = {
  [NATIONAL_LEVEL]: 'Nacional',
  [STATE_LEVEL]: 'Goiás',
  'sao-paulo-estado': 'São Paulo (estado)',
  'sao-paulo-capital': 'São Paulo (capital)',
}

// Order of the level buttons: country, states and cities.
export const LEVELS = [NATIONAL_LEVEL, STATE_LEVEL, 'sao-paulo-estado', ...CITY_SLUGS, 'sao-paulo-capital']

export const levelLabel = (level) => LABELS[level] ?? cityLabel(level)

// The button says that "Goiás" is the state vote, not a city.
export const levelButtonLabel = (level) => (level === STATE_LEVEL ? 'Goiás (estadual)' : levelLabel(level))

export const isWideLevel = (level) => level in LABELS

// State first, then only the cities that have someone in the category.
export function levelsOf(contestants) {
  const cities = new Set(contestants.flatMap((contestant) => contestant.cities ?? []))
  return [STATE_LEVEL, ...CITY_SLUGS.filter((city) => cities.has(city))]
}

export const inLevel = (contestants, level) =>
  (level === STATE_LEVEL ? contestants : contestants.filter(({ cities }) => cities?.includes(level)))
