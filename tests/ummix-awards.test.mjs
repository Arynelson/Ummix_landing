import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildPlatformLinks } from '../src/pages/ummix-awards/links.js'
import { cityLabel, fileUrl, groupContestants, initials } from '../src/pages/ummix-awards/contestants.js'
import * as content from '../src/pages/ummix-awards/awards-content.js'
import { stepStatus, todayInBrasilia } from '../src/pages/ummix-awards/calendar.js'
import { ALL_CATEGORIES, CATEGORIES } from '../src/pages/ummix-awards/categories.js'
import { heroSpectrum, heroTrophy } from '../src/pages/ummix-awards/hero-art.js'
import { loadResults, parseResults } from '../src/pages/ummix-awards/results.js'
import { parseRoute } from '../src/pages/ummix-awards/routes.js'

const { CALENDAR, DELIVERY, HOME, REGULATION } = content
const APP_URL = 'https://app.ummix.com.br'
const API_URL = 'https://app.ummix.com.br/api'

describe('buildPlatformLinks', () => {
  it('builds the vote links from spec 035 section 7.2', () => {
    assert.deepEqual(buildPlatformLinks(APP_URL, 'vote'), {
      login: 'https://app.ummix.com.br/login?redirect=/awards',
      signup: 'https://app.ummix.com.br/signup?origem=ummix-awards-2027&redirect=/awards',
    })
  })

  it('builds the case links with redirect=/awards/case', () => {
    assert.deepEqual(buildPlatformLinks(APP_URL, 'case'), {
      login: 'https://app.ummix.com.br/login?redirect=/awards/case',
      signup: 'https://app.ummix.com.br/signup?origem=ummix-awards-2027&redirect=/awards/case',
    })
  })

  it('ignores a trailing slash in the platform URL', () => {
    assert.equal(
      buildPlatformLinks('https://homolog.example.test/', 'vote').login,
      'https://homolog.example.test/login?redirect=/awards',
    )
  })

  it('falls back to the production platform URL when none is configured', () => {
    assert.equal(buildPlatformLinks('', 'vote').login, 'https://app.ummix.com.br/login?redirect=/awards')
  })

  it('rejects an unknown target', () => {
    assert.throws(() => buildPlatformLinks(APP_URL, 'other'), /Unknown platform link target/)
  })
})

describe('groupContestants', () => {
  const response = {
    edition: '2027',
    categories: [
      {
        slug: 'melhor-spot-de-radio',
        name: 'Melhor Spot de Rádio',
        kind: 'radio_spot',
        contestants: [
          { id: 'b', displayName: 'Zeta Calçados', cities: ['goiania'], title: 'Spot 1', durationSeconds: 30, photoUrl: null, mediaUrl: '/awards/2027/public/files/b/media', mediaType: 'audio/mpeg' },
          { id: 'a', displayName: 'Ávila Móveis', cities: ['anapolis'], title: 'Spot 2', durationSeconds: 15, photoUrl: null, mediaUrl: null, mediaType: null },
        ],
      },
      { slug: 'melhor-vt', name: 'Melhor VT', kind: 'tv_spot', contestants: [] },
    ],
  }

  it('indexes categories by slug, keeping empty ones', () => {
    const grouped = groupContestants(response)
    assert.deepEqual(Object.keys(grouped), ['melhor-spot-de-radio', 'melhor-vt'])
    assert.equal(grouped['melhor-vt'].contestants.length, 0)
    assert.equal(grouped['melhor-spot-de-radio'].kind, 'radio_spot')
  })

  it('sorts contestants alphabetically in pt-BR (regulation 5.1)', () => {
    const grouped = groupContestants(response)
    assert.deepEqual(grouped['melhor-spot-de-radio'].contestants.map((c) => c.id), ['a', 'b'])
  })

  it('returns an empty object for an invalid response', () => {
    assert.deepEqual(groupContestants(null), {})
    assert.deepEqual(groupContestants({}), {})
    assert.deepEqual(groupContestants({ categories: 'x' }), {})
  })

  it('skips malformed categories and contestants', () => {
    const grouped = groupContestants({
      categories: [null, { name: 'Sem slug' }, { slug: 'melhor-vt', contestants: [null, { id: 'x', displayName: 'X' }, { displayName: 'Sem id' }] }],
    })
    assert.deepEqual(Object.keys(grouped), ['melhor-vt'])
    assert.deepEqual(grouped['melhor-vt'].contestants.map((c) => c.id), ['x'])
  })
})

describe('initials', () => {
  it('uses the first letters of the first and last names', () => {
    assert.equal(initials('Dayane Alho'), 'DA')
    assert.equal(initials('maria da silva'), 'MS')
    assert.equal(initials('  Érica   Ítalo  '), 'ÉÍ')
  })

  it('handles single names and empty values', () => {
    assert.equal(initials('Flora'), 'F')
    assert.equal(initials(''), '')
    assert.equal(initials(undefined), '')
  })
})

describe('cityLabel', () => {
  it('maps the six city slugs to their labels', () => {
    assert.equal(cityLabel('anapolis'), 'Anápolis')
    assert.equal(cityLabel('aparecida-de-goiania'), 'Aparecida de Goiânia')
    assert.equal(cityLabel('goiania'), 'Goiânia')
    assert.equal(cityLabel('jatai'), 'Jataí')
    assert.equal(cityLabel('quirinopolis'), 'Quirinópolis')
    assert.equal(cityLabel('rio-verde'), 'Rio Verde')
  })

  it('returns an unknown slug unchanged', () => {
    assert.equal(cityLabel('sao-paulo'), 'sao-paulo')
  })
})

describe('fileUrl', () => {
  it('joins the API URL and a relative path', () => {
    assert.equal(
      fileUrl(API_URL, '/awards/2027/public/files/abc/photo'),
      'https://app.ummix.com.br/api/awards/2027/public/files/abc/photo',
    )
    assert.equal(fileUrl(`${API_URL}/`, 'awards/x'), 'https://app.ummix.com.br/api/awards/x')
  })

  it('returns null without a path', () => {
    assert.equal(fileUrl(API_URL, null), null)
    assert.equal(fileUrl(API_URL, ''), null)
  })

  it('keeps absolute https URLs and rejects other schemes', () => {
    assert.equal(fileUrl(API_URL, 'https://cdn.example.test/a.mp3'), 'https://cdn.example.test/a.mp3')
    assert.equal(fileUrl(API_URL, 'javascript:alert(1)'), null)
  })
})

describe('parseRoute', () => {
  it('opens each view by its address', () => {
    assert.deepEqual(parseRoute(''), { view: 'home' })
    assert.deepEqual(parseRoute('#inicio'), { view: 'home' })
    assert.deepEqual(parseRoute('#categorias'), { view: 'categories' })
    assert.deepEqual(parseRoute('#regulamento'), { view: 'regulation' })
    assert.deepEqual(parseRoute('#contato'), { view: 'contact' })
    assert.deepEqual(parseRoute('#categoria-melhor-vt'), { view: 'category', slug: 'melhor-vt' })
  })

  it('opens the view that has the section of a direct link', () => {
    assert.deepEqual(parseRoute('#reg-5'), { view: 'regulation', anchor: 'reg-5' })
    assert.deepEqual(parseRoute('#calendario'), { view: 'home', anchor: 'calendario' })
    assert.deepEqual(parseRoute('#premiacao'), { view: 'home', anchor: 'premiacao' })
  })

  it('falls back on unknown or malformed addresses', () => {
    assert.deepEqual(parseRoute('#categoria-nao-existe'), { view: 'categories' })
    assert.deepEqual(parseRoute('#categoria-musica-do-ano-no-radio'), { view: 'categories' })
    for (const hash of ['#', '#outro', '#%E0%A4%A', '#reg-9']) assert.deepEqual(parseRoute(hash), { view: 'home' })
  })
})

describe('calendar status', () => {
  it('uses the Brasilia date, not the visitor time zone', () => {
    assert.equal(todayInBrasilia(new Date('2027-01-01T02:59:00Z')), '2026-12-31')
    assert.equal(todayInBrasilia(new Date('2027-01-01T03:00:00Z')), '2027-01-01')
  })

  it('marks past, current and future steps', () => {
    const step = { start: '2027-02-01', end: '2027-02-28' }
    assert.equal(stepStatus(step, '2027-01-31'), 'next')
    assert.equal(stepStatus(step, '2027-02-01'), 'current')
    assert.equal(stepStatus(step, '2027-02-28'), 'current')
    assert.equal(stepStatus(step, '2027-03-01'), 'done')
  })
})

describe('hero art', () => {
  it('draws the trophy and the bars with stable squares', () => {
    assert.ok(heroTrophy().length > 100)
    assert.ok(heroSpectrum().length > 200)
    for (const { x, y } of [...heroTrophy(), ...heroSpectrum()]) assert.ok(x >= 0 && y >= 0)
    assert.deepEqual(heroSpectrum(), heroSpectrum())
  })
})

describe('results file (spec 035, D-31)', () => {
  const place = (name) => ({ name })
  const file = {
    version: 1,
    categories: {
      'radio-do-ano': { note: 'Nota de teste', levels: { goias: [place('Rádio A'), place('Rádio B')], jatai: [place('Rádio C')] } },
      'tv-do-ano': { pending: 'Em apuração.' },
    },
  }
  const answer = (body, { status = 200 } = {}) => async () => ({ ok: status < 400, status, text: async () => (typeof body === 'string' ? body : JSON.stringify(body)) })

  it('is asked again on every visit, from the folder next to the page', async () => {
    let request
    await loadResults('/', { fetchImpl: async (url, options) => { request = { url, options }; return answer(file)() } })
    assert.equal(request.url, '/awards-resultados-2027/resultados.json')
    assert.equal(request.options.cache, 'no-cache')
  })

  it('answers null while the file is not on the server', async () => {
    assert.equal(await loadResults('/', { fetchImpl: answer('', { status: 404 }) }), null)
    assert.equal(await loadResults('/', { fetchImpl: answer('<!doctype html><html></html>') }), null)
  })

  it('rejects on server errors and on a broken file', async () => {
    await assert.rejects(loadResults('/', { fetchImpl: answer('', { status: 503 }) }), /503/)
    await assert.rejects(loadResults('/', { fetchImpl: answer('{"version": 1,') }))
    await assert.rejects(loadResults('/', { fetchImpl: answer({ version: 2, categories: {} }) }), /version/)
  })

  it('keeps the order of the places and reads pending categories', async () => {
    const results = await loadResults('/', { fetchImpl: answer(file) })
    assert.deepEqual(results['radio-do-ano'].levels.goias.map(({ name }) => name), ['Rádio A', 'Rádio B'])
    assert.equal(results['radio-do-ano'].note, 'Nota de teste')
    assert.equal(results['tv-do-ano'].pending, 'Em apuração.')
  })

  it('never shows a place in the categories without ranking, nor more than three places', () => {
    const four = ['A', 'B', 'C', 'D'].map(place)
    const results = parseResults({
      version: 1,
      categories: {
        'partner-com-melhor-estrategia-de-midia': { levels: { goias: four } },
        'melhor-atendimento-ummix-ads': { levels: { goias: four } },
        'melhor-vt': { levels: { goias: four } },
        'musica-do-ano-no-radio': { levels: { goias: four } },
        'nao-existe': { levels: { goias: four } },
        'tv-do-ano': { levels: { goias: four, marte: four, jatai: [] } },
      },
    })
    assert.deepEqual(Object.keys(results), ['tv-do-ano'])
    assert.deepEqual(Object.keys(results['tv-do-ano'].levels), ['goias'])
    assert.equal(results['tv-do-ano'].levels.goias.length, 3)
  })

  it('reads who worked with the winner', () => {
    const [first, second] = parseResults({
      version: 1,
      categories: { 'anunciante-presenca': { levels: { goias: [{ name: 'A', detail: 'Jataí', agency: 'Agência A', partner: 'Partner A' }, { name: 'B' }] } } },
    })['anunciante-presenca'].levels.goias
    assert.deepEqual(first, { name: 'A', detail: 'Jataí', agency: 'Agência A', partner: 'Partner A' })
    assert.deepEqual(second, { name: 'B', detail: null, agency: null, partner: null })
  })
})

describe('categories of the page', () => {
  const by = (decision) => CATEGORIES.filter((category) => category.decision === decision)

  // The 5 music categories are off the page for now (Edy, 23/12/2026): SHOW_MUSIC in categories.js.
  it('has 21 categories: 11 by data, 8 by vote and 2 mixed', () => {
    assert.equal(CATEGORIES.length, 21)
    assert.deepEqual([by('data').length, by('vote').length, by('mixed').length], [11, 8, 2])
    assert.deepEqual(CATEGORIES.filter(({ submitsCase }) => submitsCase).map(({ slug }) => slug), ['campanha-do-ano'])
  })

  it('keeps the 26 categories of the regulation', () => {
    assert.equal(new Set(ALL_CATEGORIES.map(({ slug }) => slug)).size, 26)
    assert.equal(ALL_CATEGORIES.filter(({ audience }) => audience === 'Música').length, 5)
  })

  it('talks about 21 categories and never about music, except in the regulation', () => {
    const texts = JSON.stringify({ ...content, REGULATION: null })
    assert.doesNotMatch(texts, /m[úu]sic|artista|São Paulo/i)
    assert.doesNotMatch(texts, /26 categorias|dezesseis/i)
    assert.equal(content.ACTIONS.seeCategories, 'Ver as 21 categorias')
    assert.equal(content.CATEGORY_LIST.title, 'As 21 categorias')
    assert.match(content.CATEGORY_LIST.text, /^Onze são apuradas/)
    assert.deepEqual(HOME.competitors.cards.map(({ count }) => count), ['11', '7', '2', '1'])
    assert.ok(content.FACTS.some(({ value, label }) => value === '21' && label.startsWith('categorias')))
    assert.match(JSON.stringify(REGULATION), /São 26 categorias\. Dezesseis/)
  })

  it('uses the slugs of the platform in the vote categories (spec 035, section 6)', () => {
    assert.deepEqual(by('vote').map(({ slug }) => slug).sort(), [
      'campanha-do-ano', 'gestor-ou-empresario-com-visao-de-marketing', 'melhor-spot-de-radio', 'melhor-spot-de-radio-de-instituicao',
      'melhor-vt', 'profissional-de-marketing-do-ano', 'profissional-de-midia-do-ano', 'profissional-de-veiculo-do-ano',
    ])
  })

  it('explains the rule of every category', () => {
    for (const { slug, rule } of CATEGORIES) assert.ok(rule.length > 0 && rule.every((block) => block.text || block.list), slug)
  })

  it('lists the contestants of the mixed categories in alphabetical order', () => {
    for (const { slug, contestants } of by('mixed')) {
      const names = contestants.map(({ name }) => name)
      assert.ok(names.length > 1, slug)
      assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b, 'pt-BR')))
    }
  })
})

describe('regulation (spec 035, D-19, D-21, D-31)', () => {
  const texts = REGULATION.sections.flatMap(({ blocks }) => blocks.map(({ text }) => text).filter(Boolean))
  const item = (number) => texts.find((text) => text.startsWith(`${number}. `))

  it('has no trace of the old 1 to 10 grades in the voting texts', () => {
    const votingTexts = [
      ...CATEGORIES.filter(({ decision }) => decision === 'vote').map(({ rule }) => JSON.stringify(rule)),
      JSON.stringify(HOME.voters),
      item('3.4'),
      ...['5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7'].map(item),
    ]
    for (const text of votingTexts) {
      assert.doesNotMatch(text, /1 a 10|nota média|notas médias|dão nota|dá uma nota|a nota |Essas notas|Nota final/)
    }
  })

  it('explains one vote per category and level, the share of each group and the jury tie-break', () => {
    assert.match(item('5.4'), /cada voto vale um voto/)
    assert.match(item('5.5'), /40% dos votos dos usuários e 20% dos votos do júri fica com 30%/)
    assert.match(item('5.5'), /Empate: vence quem teve mais votos do júri convidado/)
    assert.match(item('5.6'), /Esses votos são descartados/)
  })

  it('lets a professional ask to have the name removed (item 2.2)', () => {
    assert.ok(item('2.2').endsWith('O profissional que não quiser aparecer na página pode pedir a retirada do seu nome à Comissão Organizadora.'))
  })

  it('promises the data results on January 1st (item 4.6)', () => {
    assert.match(item('4.6'), /divulgado na página do prêmio em 1º de janeiro de 2027, com 1º, 2º e 3º lugar/)
  })

  it('lists the 26 categories and the calendar in tables', () => {
    const tables = REGULATION.sections.flatMap(({ blocks }) => blocks).filter(({ table }) => table).map(({ table }) => table)
    assert.ok(tables.some(({ rows }) => rows.length === 26))
    assert.ok(tables.some(({ rows }) => rows.length === CALENDAR.steps.length && rows.at(-1)[1] === '10 de março de 2027'))
  })

  it('says the honorees are announced as soon as they are confirmed', () => {
    assert.match(item('6.4'), /anunciados assim que confirmados/)
    assert.match(JSON.stringify(DELIVERY), /anunciados assim que confirmados/)
  })
})
