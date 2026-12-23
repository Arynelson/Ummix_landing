// Podium of the categories decided by data (spec 035, D-31).
// The folder is uploaded by hand on January 1st, 2027. It must never be in the repository or in the build:
// anything there could be read before the date.
import { CATEGORIES } from './categories.js'
import { LEVELS } from './levels.js'

export const RESULTS_FOLDER = 'awards-resultados-2027'

const PLACES = 3
const REQUEST_TIMEOUT_MS = 15_000
const LOGO_NAME = /^[a-z0-9-]+\.(png|svg|jpg|webp)$/
// Partner and Melhor Atendimento also depend on the votes of the clients: they never show places here.
const RANKED = new Set(CATEGORIES.filter(({ decision }) => decision === 'data').map(({ slug }) => slug))

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null)

export function parseResults(file, baseUrl) {
  if (!isObject(file) || file.version !== 1 || !isObject(file.categories)) {
    throw new Error('Results file with an unknown version or format')
  }

  const logoUrl = (logo) => (LOGO_NAME.test(logo ?? '') ? `${baseUrl}${RESULTS_FOLDER}/logos/${logo}` : null)
  // logoOnDark: light logos need a dark background to be seen.
  const company = (value) => (text(value?.name) ? { name: text(value.name), logo: logoUrl(value.logo), logoOnDark: value.logoOnDark === true } : null)
  const winner = (value) => ({
    ...company(value),
    detail: text(value.detail),
    agency: company(value.agency),
    partner: company(value.partner),
  })

  const results = {}
  for (const [slug, category] of Object.entries(file.categories)) {
    if (!RANKED.has(slug) || !isObject(category)) continue
    if (text(category.pending)) {
      results[slug] = { pending: text(category.pending) }
      continue
    }
    const levels = {}
    for (const level of LEVELS) {
      const places = category.levels?.[level]
      const winners = Array.isArray(places) ? places.slice(0, PLACES) : []
      // A place without a name would move the others up: hide the whole level instead.
      if (winners.length > 0 && winners.every((place) => text(place?.name))) levels[level] = winners.map(winner)
    }
    if (Object.keys(levels).length > 0) results[slug] = { note: text(category.note), levels }
  }
  return results
}

// null: the file is not there yet. Rejects on network errors, server errors and broken files.
export async function loadResults(baseUrl, { fetchImpl = fetch } = {}) {
  const response = await fetchImpl(`${baseUrl}${RESULTS_FOLDER}/resultados.json`, {
    headers: { Accept: 'application/json' },
    // Corrections replace the same file.
    cache: 'no-cache',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  if (response.status === 404) return null
  if (!response.ok) throw new Error(`Results file answered ${response.status}`)

  const body = await response.text()
  // Some servers answer an HTML page with status 200 for a file that does not exist.
  if (body.trimStart().startsWith('<')) return null
  return parseResults(JSON.parse(body), baseUrl)
}
