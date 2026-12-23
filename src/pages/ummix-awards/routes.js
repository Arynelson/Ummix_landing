import { REGULATION } from './awards-content.js'
import { findCategory } from './categories.js'

const VIEWS = { inicio: 'home', categorias: 'categories', regulamento: 'regulation', contato: 'contact' }
const HOME_SECTIONS = ['quem-concorre', 'calendario', 'premiacao']
const CATEGORY_PREFIX = 'categoria-'

export const categoryHref = (slug) => `#${CATEGORY_PREFIX}${slug}`

// The page has one address (/awards) and one view per #hash, like the award site it follows.
export function parseRoute(hash) {
  const id = String(hash ?? '').replace(/^#/, '')
  if (Object.hasOwn(VIEWS, id)) return { view: VIEWS[id] }
  if (HOME_SECTIONS.includes(id)) return { view: 'home', anchor: id }
  if (REGULATION.sections.some((section) => section.id === id)) return { view: 'regulation', anchor: id }
  if (id.startsWith(CATEGORY_PREFIX)) {
    const slug = id.slice(CATEGORY_PREFIX.length)
    return findCategory(slug) ? { view: 'category', slug } : { view: 'categories' }
  }
  return { view: 'home' }
}
