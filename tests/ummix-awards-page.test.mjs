import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

import * as content from '../src/pages/ummix-awards/awards-content.js'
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
      ['2027-01-01', '2027-02-28'],
      ['2027-01-01', '2027-01-31'],
      ['2027-01-04', '2027-01-04'],
      ['2027-02-01', '2027-02-28'],
      ['2027-03-03', '2027-03-03'],
      ['2027-03-10', '2027-03-10'],
    ])
  })

  it('has no date from the superseded calendar', () => {
    for (const oldDate of ['4 de fevereiro', '4 de março', '4 a 31 de janeiro', '4/2', '4/3']) {
      assert.ok(!allTexts.includes(oldDate), `superseded date found: ${oldDate}`)
    }
  })

  it('says the R$ 60 mil figure is an estimate wherever the award explains it', () => {
    const cashback = content.AWARDS.items.find((item) => item.title.includes('R$ 60 mil'))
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

  it('limits the first view and offers all contestants', async () => {
    const contestants = Array.from({ length: 44 }, (_, index) => ({ ...contestant, id: String(index) }))
    const html = render(await load('ContestantCards.jsx'), { status: 'ready', contestants, apiUrl: API_URL, categoryName: 'Melhor Spot de Rádio' })
    assert.equal(count(html, /<li data-contestant/g), 6)
    assert.match(html, /<button[^>]*aria-expanded="false"[^>]*>Ver todos os 44 concorrentes</)
  })
})

describe('AwardsLanding', () => {
  it('has "Votar" and "Inscrever case" in the top bar and in the hero', async () => {
    const html = render(await load('AwardsLanding.jsx'))
    const top = html.slice(html.indexOf('<header'), html.indexOf('</header>'))
    const hero = html.slice(html.indexOf('id="inicio"'), html.indexOf('id="categorias"'))
    for (const area of [top, hero]) {
      assert.match(area, /<button[^>]*data-awards-trigger="vote"[^>]*>Votar</)
      assert.match(area, /<button[^>]*data-awards-trigger="case"[^>]*>Inscrever case</)
    }
  })

  it('has the six sections linked by the navigation', async () => {
    const html = render(await load('AwardsLanding.jsx'))
    for (const { href } of content.NAVIGATION) {
      assert.ok(html.includes(`id="${href.slice(1)}"`), `section missing: ${href}`)
    }
    assert.equal(count(html, /<h1/g), 1)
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
