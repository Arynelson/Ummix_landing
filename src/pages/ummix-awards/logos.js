// Company logos of the award file sent by Edy (23/12/2026). The file name is the slug of the company name.
const FILES = import.meta.glob('./logos/*', { eager: true, import: 'default', query: '?url&no-inline' })

export const LOGOS = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.')), url]),
)

// Names of the contestants list that Edy's file links to a logo with another name.
const OTHER_NAMES = {
  b300: 'b300-converte',
  'dpg-central-brasil': 'dpg-desigual',
  'pede-o-menu-gastronomia-mobile-brasil': 'pede-o-menu',
  senac: 'senac-goias',
  'terra-forte-controle-de-pragas': 'terra-forte',
}

// Light logos need a dark background to be seen.
const LIGHT = new Set(['positiva-contabilidade', 'paeze-supermercados', 'op-s-publicidade', 'cubo-de-ideias', 'dpg-desigual', 'moov-101-7-fm'])

const slugOf = (name) => name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function findLogo(name) {
  const slug = slugOf(name)
  const key = OTHER_NAMES[slug] ?? slug
  return Object.hasOwn(LOGOS, key) ? { name, url: LOGOS[key], onDark: LIGHT.has(key) } : null
}

// Someone who serves two stations comes as "Station A e Station B". An unknown name gives no logo: never guess.
export function companyLogos(name) {
  if (!name) return []
  const whole = findLogo(name)
  if (whole) return [whole]
  const parts = name.split(' e ').map(findLogo)
  return parts.every(Boolean) ? parts : []
}
