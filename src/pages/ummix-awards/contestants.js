// Pure helpers for the public contestants API (spec 035, RF-05 and PD-14).
export const DEFAULT_API_URL = 'https://app.ummix.com.br/api'
export const CONTESTANTS_PATH = '/awards/2027/public/contestants'

const CITY_LABELS = {
  anapolis: 'Anápolis',
  'aparecida-de-goiania': 'Aparecida de Goiânia',
  goiania: 'Goiânia',
  jatai: 'Jataí',
  quirinopolis: 'Quirinópolis',
  'rio-verde': 'Rio Verde',
}

export const CITY_SLUGS = Object.keys(CITY_LABELS)

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

const byDisplayName = (a, b) =>
  String(a.displayName ?? '').localeCompare(String(b.displayName ?? ''), 'pt-BR', { sensitivity: 'base' })

// Indexes the API categories by slug so the page can merge them with the static category texts.
export function groupContestants(apiResponse) {
  if (!isObject(apiResponse) || !Array.isArray(apiResponse.categories)) return {}

  const grouped = {}
  for (const category of apiResponse.categories) {
    if (!isObject(category) || typeof category.slug !== 'string' || category.slug === '') continue
    const contestants = Array.isArray(category.contestants)
      ? category.contestants.filter((item) => isObject(item) && item.id != null)
      : []
    grouped[category.slug] = {
      slug: category.slug,
      name: category.name ?? '',
      kind: category.kind ?? '',
      contestants: [...contestants].sort(byDisplayName),
    }
  }
  return grouped
}

const REQUEST_TIMEOUT_MS = 15_000

const apiBase = (apiUrl) => String(apiUrl || DEFAULT_API_URL).trim().replace(/\/+$/, '')

// Reads the public list. Rejects on network, timeout or HTTP errors: the page then shows the empty state (PD-14).
export async function loadContestants(apiUrl, { fetchImpl = fetch } = {}) {
  const response = await fetchImpl(`${apiBase(apiUrl)}${CONTESTANTS_PATH}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`Contestants API answered ${response.status}`)
  return groupContestants(await response.json())
}

export function initials(name) {
  const words = String(name ?? '').trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return ''
  const first = words[0][0]
  const last = words.length > 1 ? words[words.length - 1][0] : ''
  return `${first}${last}`.toLocaleUpperCase('pt-BR')
}

export function cityLabel(slug) {
  return CITY_LABELS[slug] ?? slug
}

// photoUrl and mediaUrl come as paths relative to the API URL (PD-01).
export function fileUrl(apiUrl, path) {
  if (typeof path !== 'string' || path.trim() === '') return null
  const value = path.trim()
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return /^https:\/\//i.test(value) ? value : null

  return `${apiBase(apiUrl)}${value.startsWith('/') ? '' : '/'}${value}`
}
