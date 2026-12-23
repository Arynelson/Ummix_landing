import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildPlatformLinks } from '../src/pages/ummix-awards/links.js'
import { cityLabel, fileUrl, groupContestants, initials } from '../src/pages/ummix-awards/contestants.js'
import { scrollToHash } from '../src/pages/ummix-awards/scroll-to-hash.js'
import { AWARDS, CATEGORIES, REGULATION } from '../src/pages/ummix-awards/awards-content.js'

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

describe('scrollToHash', () => {
  const fakeDocument = (ids) => {
    const calls = []
    const getElementById = (id) => (ids.includes(id) ? { scrollIntoView: (options) => calls.push([id, options]) } : null)
    return { calls, getElementById }
  }

  it('jumps to the section of a direct link such as /awards#regulamento', () => {
    const doc = fakeDocument(['regulamento'])
    scrollToHash('#regulamento', doc)
    assert.deepEqual(doc.calls, [['regulamento', { behavior: 'instant' }]])
  })

  it('does nothing without a hash, with an unknown one or with a malformed one', () => {
    const doc = fakeDocument(['regulamento', ''])
    for (const hash of ['', '#', '#outro', '#%E0%A4%A']) scrollToHash(hash, doc)
    assert.deepEqual(doc.calls, [])
  })
})

describe('voting rule of the 21/12 regulation (spec 035, D-19)', () => {
  const { sections } = REGULATION
  const item = (number) => sections.flatMap(({ items }) => items).find((text) => text.startsWith(`${number}. `))

  it('has no trace of the old 1 to 10 grades in the vote categories', () => {
    const votingTexts = [
      JSON.stringify(CATEGORIES.items),
      JSON.stringify(CATEGORIES.voters),
      CATEGORIES.description,
      item('3.4'),
      sections.find(({ id }) => id === 'reg-5').intro,
      ...sections.find(({ id }) => id === 'reg-5').items,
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
    for (const { slug, how } of CATEGORIES.items) {
      assert.match(how, slug === 'campanha-do-ano' ? /de 1º a 28 de fevereiro de 2027/ : /de 1º de janeiro a 28 de fevereiro de 2027/)
    }
  })

  it('says the honorees are announced as soon as they are confirmed', () => {
    assert.match(item('6.4'), /anunciados assim que confirmados/)
    const honor = AWARDS.items.find(({ title }) => title === 'Homenagem Ummix Ads')
    assert.doesNotMatch(honor.text, /só no evento/)
  })
})
