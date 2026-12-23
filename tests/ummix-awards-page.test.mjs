import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

import * as content from '../src/pages/ummix-awards/awards-content.js'
import { CATEGORIES } from '../src/pages/ummix-awards/categories.js'
import { loadContestants } from '../src/pages/ummix-awards/contestants.js'
import { buildContactPayload } from '../src/pages/ummix-awards/contact.js'

const API_URL = 'https://api.example.test/api'
const VOTE_NOTICE = 'Para votar, você precisa de uma conta na Ummix Ads. Quem ainda não tem se cadastra grátis, em poucos minutos.'
const CASE_NOTICE = 'Para inscrever um case, você precisa de uma conta na Ummix Ads. Quem ainda não tem se cadastra grátis, em poucos minutos.'

// Vite only transforms the JSX here: middleware mode opens no port.
let vite
const load = async (file) => (await vite.ssrLoadModule(`/src/pages/ummix-awards/${file}`)).default
const render = (component, props) => renderToStaticMarkup(createElement(component, props))
const count = (html, pattern) => (html.match(pattern) ?? []).length

before(async () => {
  vite = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)),
    configFile: false,
    envFile: false,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
})
after(() => vite?.close())

describe('award texts', () => {
  const allTexts = JSON.stringify(content)

  it('follows the calendar of decision D-21', () => {
    assert.deepEqual(content.CALENDAR.steps.map(({ start, end }) => [start, end]), [
      ['2027-01-01', '2027-01-03'],
      ['2027-01-04', '2027-01-31'],
      ['2027-02-01', '2027-02-28'],
      ['2027-03-01', '2027-03-03'],
      ['2027-03-04', '2027-03-10'],
    ])
  })

  it('has no date from the superseded calendar', () => {
    for (const oldDate of ['4 de fevereiro', '4 de março', '4 a 31 de janeiro', '4/2', '4/3']) {
      assert.ok(!allTexts.includes(oldDate), `superseded date found: ${oldDate}`)
    }
  })

  it('says the R$ 60 mil figure is an estimate wherever the award explains it', () => {
    const cashback = content.PRIZES.items.find((item) => item.title.includes('R$ 60 mil'))
    assert.match(cashback.text, /estimativa/)
  })
})

describe('PlatformNotice', () => {
  it('shows the exact vote text and links', async () => {
    const html = render(await load('PlatformNotice.jsx'), { target: 'vote', appUrl: 'https://app.ummix.com.br', onClose() {} })
    assert.ok(html.includes(VOTE_NOTICE))
    assert.match(html, /href="https:\/\/app\.ummix\.com\.br\/login\?redirect=\/awards"[^>]*>Já tenho conta</)
    assert.match(html, /href="https:\/\/app\.ummix\.com\.br\/signup\?origem=ummix-awards-2027&amp;redirect=\/awards"[^>]*>Criar conta grátis</)
  })

  it('shows the case text and links', async () => {
    const html = render(await load('PlatformNotice.jsx'), { target: 'case', appUrl: 'https://app.ummix.com.br', onClose() {} })
    assert.ok(html.includes(CASE_NOTICE))
    assert.ok(!html.includes('Para votar'))
    assert.equal(count(html, /redirect=\/awards\/case"/g), 2)
  })
})

describe('loadContestants', () => {
  it('reads the public endpoint and groups by category', async () => {
    let requested
    const grouped = await loadContestants(`${API_URL}/`, {
      fetchImpl: async (url) => {
        requested = url
        return { ok: true, json: async () => ({ categories: [{ slug: 'melhor-vt', contestants: [] }] }) }
      },
    })
    assert.equal(requested, `${API_URL}/awards/2027/public/contestants`)
    assert.deepEqual(Object.keys(grouped), ['melhor-vt'])
  })

  it('rejects when the API answers with an error', async () => {
    await assert.rejects(loadContestants(API_URL, { fetchImpl: async () => ({ ok: false, status: 503 }) }), /503/)
  })
})

describe('ContestantCards', () => {
  const contestant = {
    id: 'a', displayName: 'Anunciante Teste', roleTitle: null, companyName: 'Empresa Teste', cities: ['jatai', 'rio-verde'],
    title: 'Peça de teste', durationSeconds: 30, photoUrl: null, mediaUrl: '/awards/2027/public/files/a/media', mediaType: 'audio/mpeg',
  }

  it('shows "Concorrentes em breve" on API failure and on an empty category', async () => {
    const ContestantCards = await load('ContestantCards.jsx')
    for (const props of [{ status: 'error', contestants: undefined }, { status: 'ready', contestants: [] }, { status: 'ready', contestants: undefined }]) {
      assert.match(render(ContestantCards, { ...props, apiUrl: API_URL, categoryName: 'Melhor VT' }), /Concorrentes em breve/)
    }
  })

  it('shows loading without the empty text', async () => {
    const html = render(await load('ContestantCards.jsx'), { status: 'loading', apiUrl: API_URL, categoryName: 'Melhor VT' })
    assert.match(html, /Carregando concorrentes/)
    assert.doesNotMatch(html, /Concorrentes em breve/)
  })

  it('renders names, cities, initials and an on-demand audio player', async () => {
    const html = render(await load('ContestantCards.jsx'), { status: 'ready', contestants: [contestant], apiUrl: API_URL, categoryName: 'Melhor Spot de Rádio' })
    assert.match(html, /Anunciante Teste/)
    assert.match(html, /Jataí/)
    assert.match(html, /Rio Verde/)
    assert.match(html, />AT</)
    assert.match(html, /<audio[^>]*preload="none"/)
    assert.match(html, /src="https:\/\/api\.example\.test\/api\/awards\/2027\/public\/files\/a\/media"/)
  })

  it('renders video for mp4 and lazy photos', async () => {
    const html = render(await load('ContestantCards.jsx'), {
      status: 'ready', apiUrl: API_URL, categoryName: 'Melhor VT',
      contestants: [{ ...contestant, mediaType: 'video/mp4', photoUrl: '/awards/2027/public/files/a/photo' }],
    })
    assert.match(html, /<video[^>]*preload="none"/)
    assert.match(html, /<img[^>]*loading="lazy"/)
  })

  it('shows every contestant of the category', async () => {
    const contestants = Array.from({ length: 50 }, (_, index) => ({ ...contestant, id: String(index) }))
    const html = render(await load('ContestantCards.jsx'), { status: 'ready', contestants, apiUrl: API_URL, categoryName: 'Melhor Spot de Rádio' })
    assert.equal(count(html, /<li data-contestant/g), 50)
  })
})

describe('CategoryView', () => {
  const category = (slug) => CATEGORIES.find((item) => item.slug === slug)
  const names = (html) => [...html.matchAll(/data-place="(\d)"[\s\S]*?data-name="([^"]+)"/g)].map(([, place, name]) => `${place} ${name}`)
  const base = { status: 'ready', contestants: [], results: { status: 'missing', categories: {} }, level: 'goias', onLevel() {}, onAction() {}, apiUrl: API_URL }
  const show = async (slug, props) => render(await load('CategoryView.jsx'), { ...base, category: category(slug), ...props })
  const ready = (categories) => ({ status: 'ready', categories })
  const radio = { levels: { goias: [{ name: 'Rádio A' }, { name: 'Rádio B' }, { name: 'Rádio C' }], jatai: [{ name: 'Rádio D' }] }, note: 'Nota de teste' }

  it('promises the result on January 1st while the file is missing', async () => {
    const html = await show('radio-do-ano')
    assert.match(html, /Resultado em 1º de janeiro/)
    assert.deepEqual(names(html), [])
  })

  it('says it could not load the result when the server fails', async () => {
    const html = await show('radio-do-ano', { results: { status: 'error', categories: {} } })
    assert.match(html, /Não foi possível carregar o resultado/)
    assert.doesNotMatch(html, /Resultado em 1º de janeiro/)
  })

  it('shows the podium of the state and of a city, read in order', async () => {
    const results = ready({ 'radio-do-ano': radio })
    const state = await show('radio-do-ano', { results })
    assert.deepEqual(names(state), ['1 Rádio A', '2 Rádio B', '3 Rádio C'])
    assert.match(state, /Nota de teste/)
    assert.deepEqual(names(await show('radio-do-ano', { results, level: 'jatai' })), ['1 Rádio D'])
  })

  it('falls back to the state when the city has no result', async () => {
    assert.deepEqual(names(await show('radio-do-ano', { results: ready({ 'radio-do-ano': radio }), level: 'anapolis' })).length, 3)
  })

  it('shows the pending text of a category still being calculated', async () => {
    const html = await show('musica-do-ano-no-radio', { results: ready({ 'musica-do-ano-no-radio': { pending: 'Em apuração: teste.' } }) })
    assert.match(html, /Em apuração: teste\./)
    assert.match(await show('tv-do-ano', { results: ready({}) }), /Em apuração/)
  })

  it('keeps partners without a place, even with results on the server', async () => {
    const slug = 'partner-com-melhor-estrategia-de-midia'
    const html = await show(slug, { results: ready({ [slug]: radio }) })
    assert.deepEqual(names(html), [])
    assert.match(html, /em ordem alfabética/)
  })

  it('offers the vote and filters the contestants by city', async () => {
    const contestants = [
      { id: 'a', displayName: 'Peça A', cities: ['jatai'] },
      { id: 'b', displayName: 'Peça B', cities: ['goiania', 'jatai'] },
      { id: 'c', displayName: 'Peça C', cities: ['goiania'] },
    ]
    const state = await show('melhor-vt', { contestants })
    assert.match(state, /<button[^>]*data-awards-trigger="vote"[^>]*>Votar</)
    assert.equal(count(state, /<li data-contestant/g), 3)
    assert.equal(count(state, /aria-pressed="/g), 3)
    const city = await show('melhor-vt', { contestants, level: 'jatai' })
    assert.equal(count(city, /<li data-contestant/g), 2)
    assert.doesNotMatch(city, /Peça C/)
  })

  it('invites to submit a case before the cases of the year arrive', async () => {
    const html = await show('campanha-do-ano')
    assert.match(html, /<button[^>]*data-awards-trigger="case"[^>]*>Inscrever case</)
    assert.match(html, /Aguardando inscrições/)
    assert.doesNotMatch(html, /data-awards-trigger="vote"/)
  })
})

describe('AwardsLanding', () => {
  const page = async (initialHash) => render(await load('AwardsLanding.jsx'), { initialHash })

  it('has the menu with "Inscrever case", "Votar" and the login', async () => {
    const html = await page('')
    const top = html.slice(html.indexOf('<header'), html.indexOf('</header>'))
    assert.match(top, /<button[^>]*data-awards-trigger="vote"[^>]*>Votar</)
    assert.match(top, /<button[^>]*data-awards-trigger="case"[^>]*>Inscrever case</)
    assert.match(top, /<a[^>]*href="https:\/\/app\.ummix\.com\.br\/login\?redirect=\/awards"[^>]*>Entrar</)
    for (const { href, label } of content.NAVIGATION) assert.ok(top.includes(`href="${href}"`), label)
  })

  it('opens on the cover with the trophy and the R$ 60 mil highlight', async () => {
    const html = await page('')
    const hero = html.slice(html.indexOf('id="inicio"'), html.indexOf('id="quem-concorre"'))
    assert.match(hero, /Ummix Awards 2027/)
    assert.match(hero, /R\$ 60 mil/)
    assert.equal(count(hero, /<svg/g), 2)
    assert.match(hero, /data-awards-trigger="case"/)
    assert.doesNotMatch(html, /Prévia do site/)
  })

  it('has one main heading and the current page marked in every view', async () => {
    for (const [hash, current] of [['', '#inicio'], ['#categorias', '#categorias'], ['#categoria-melhor-vt', '#categorias'], ['#regulamento', '#regulamento'], ['#contato', null]]) {
      const html = await page(hash)
      assert.equal(count(html, /<h1/g), 1, hash)
      assert.equal(html.match(/<a[^>]*aria-current="page"[^>]*>/)?.[0].match(/href="([^"]+)"/)[1] ?? null, current, hash)
    }
  })

  it('lists the 26 categories and links to each one', async () => {
    const html = await page('#categorias')
    for (const { slug } of CATEGORIES) assert.ok(html.includes(`href="#categoria-${slug}"`), slug)
  })

  it('has the regulation index pointing to its sections', async () => {
    const html = await page('#regulamento')
    for (const { id } of content.REGULATION.sections) {
      assert.ok(html.includes(`href="#${id}"`) && html.includes(`id="${id}"`), id)
    }
  })
})

describe('contact form', () => {
  it('labels every field', async () => {
    const html = render(await load('AwardsContactForm.jsx'))
    const ids = [...html.matchAll(/<(?:input|select|textarea)[^>]*\sid="([^"]+)"/g)].map((match) => match[1])
    assert.equal(ids.length, count(html, /<(?:input|select|textarea)\b/g))
    assert.equal(ids.length, 6)
    for (const id of ids) assert.ok(html.includes(`for="${id}"`), `label missing: ${id}`)
  })

  it('sends the awards_contact form type with trimmed fields', () => {
    assert.deepEqual(
      buildContactPayload({ name: ' Maria ', email: ' maria@example.test ', company: '', subject: 'Votação', message: ' Oi ', website: '' }),
      { _form_type: 'awards_contact', name: 'Maria', email: 'maria@example.test', company: '', subject: 'Votação', message: 'Oi', website: '' },
    )
  })
})
