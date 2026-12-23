import { useCallback, useEffect, useRef, useState } from 'react'
import { SubFooter } from '../subpages/SubChrome.jsx'
import AwardsContactForm from './AwardsContactForm.jsx'
import AwardsHeader from './AwardsHeader.jsx'
import AwardsRegulation from './AwardsRegulation.jsx'
import { ACTIONS, AWARDS, CALENDAR, CATEGORIES, CITIES_NOTE, CONTACT, FOOTER_NOTE, HERO } from './awards-content.js'
import { BUTTON } from './button-styles.js'
import ContestantCards from './ContestantCards.jsx'
import { DEFAULT_API_URL, loadContestants } from './contestants.js'
import { DEFAULT_APP_URL } from './links.js'
import PlatformNotice from './PlatformNotice.jsx'
import { scrollToHash } from './scroll-to-hash.js'
import Section from './Section.jsx'

const APP_URL = import.meta.env.VITE_UMMIX_APP_URL || DEFAULT_APP_URL
const API_URL = import.meta.env.VITE_UMMIX_API_URL || DEFAULT_API_URL

function useContestants() {
  const [state, setState] = useState({ status: 'loading', categories: {} })

  useEffect(() => {
    let active = true
    loadContestants(API_URL)
      .then((categories) => {
        if (active) setState({ status: 'ready', categories })
      })
      .catch((error) => {
        console.error('Could not load the Ummix Awards contestants', error)
        if (active) setState({ status: 'error', categories: {} })
      })
    return () => {
      active = false
    }
  }, [])

  return state
}

function Hero({ onAction }) {
  return (
    <section id="inicio" className="awards-on-dark scroll-mt-16 bg-ink-900 px-5 pb-14 pt-32 text-white md:px-10 md:pb-20 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <p className="awards-kicker">{HERO.kicker}</p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.02em] md:text-6xl">{HERO.title}</h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/80">{HERO.lead}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" data-awards-trigger="vote" onClick={(event) => onAction('vote', event.currentTarget)} className={`${BUTTON.primary} min-h-12 sm:px-10`}>{ACTIONS.vote}</button>
          <button type="button" data-awards-trigger="case" onClick={(event) => onAction('case', event.currentTarget)} className={`${BUTTON.outlineLight} min-h-12`}>{ACTIONS.submitCase}</button>
        </div>
        <p className="mt-6 flex flex-wrap gap-x-6 text-sm font-semibold">
          <a href="#categorias" className="inline-flex min-h-11 items-center underline underline-offset-4">{ACTIONS.seeCategories}</a>
          <a href="#regulamento" className="inline-flex min-h-11 items-center underline underline-offset-4">{ACTIONS.readRegulation}</a>
        </p>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {HERO.facts.map(({ value, label }) => (
            <div key={value} className="flex flex-col-reverse justify-end gap-2 bg-ink-900 p-5">
              <dt className="text-sm leading-relaxed text-white/75">{label}</dt>
              <dd className="font-display text-2xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Category({ category, status, contestants, onAction }) {
  const { labels } = CATEGORIES
  const details = [[labels.who, category.who], [labels.how, category.how], [labels.winner, category.winner]]

  return (
    <article id={category.slug} aria-labelledby={`${category.slug}-title`} className="scroll-mt-24 rounded-xl border border-ink-900/10 bg-ink-50 p-5 md:p-8">
      <h3 id={`${category.slug}-title`} className="text-2xl font-semibold leading-tight text-ink-900">{category.name}</h3>
      <dl className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
        {details.map(([label, text]) => (
          <div key={label}>
            <dt className="text-sm font-semibold text-ink-900">{label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-ink-600">{text}</dd>
          </div>
        ))}
      </dl>
      <h4 className="mb-4 mt-8 text-lg font-semibold text-ink-900">{labels.contestants}</h4>
      <ContestantCards status={status} contestants={contestants} apiUrl={API_URL} categoryName={category.name} />
      {category.submitsCase ? (
        <div className="mt-6">
          <button type="button" data-awards-trigger="case" onClick={(event) => onAction('case', event.currentTarget)} className={BUTTON.primary}>{ACTIONS.submitCase}</button>
        </div>
      ) : null}
    </article>
  )
}

function Categories({ onAction }) {
  const { status, categories } = useContestants()
  const { dataNote, voters } = CATEGORIES

  return (
    <Section id="categorias" kicker={CATEGORIES.kicker} title={CATEGORIES.title} description={CATEGORIES.description}>
      <p className="-mt-4 mb-8 max-w-3xl text-sm leading-relaxed text-ink-600">{CITIES_NOTE}</p>
      <div className="grid gap-6">
        {CATEGORIES.items.map((category) => (
          <Category key={category.slug} category={category} status={status} contestants={categories[category.slug]?.contestants} onAction={onAction} />
        ))}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-semibold text-ink-900">{voters.title}</h3>
          <dl className="mt-5 grid gap-5">
            {voters.groups.map(({ weight, name, text }) => (
              <div key={name} className="border-t border-ink-900/15 pt-4">
                <dt className="font-semibold text-ink-900">{name} <span className="text-red-600">({weight})</span></dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-600">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-ink-900">{dataNote.title}</h3>
          <p className="mt-5 leading-relaxed text-ink-600">{dataNote.text}</p>
        </div>
      </div>
    </Section>
  )
}

function Calendar() {
  return (
    <Section id="calendario" kicker={CALENDAR.kicker} title={CALENDAR.title} description={CALENDAR.description} muted>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CALENDAR.steps.map(({ start, date, title, text }) => (
          <li key={`${start}-${title}`} className="rounded-xl border border-ink-900/10 bg-white p-6">
            <p className="text-sm font-semibold text-red-600">{date}</p>
            <h3 className="mt-3 text-lg font-semibold text-ink-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Awards({ onAction }) {
  const { privacy, caseCta } = AWARDS

  return (
    <Section id="premiacao" kicker={AWARDS.kicker} title={AWARDS.title} description={AWARDS.description} muted>
      <div className="grid gap-4 md:grid-cols-2">
        {[...AWARDS.items, privacy].map(({ title, text }) => (
          <div key={title} className="rounded-xl border border-ink-900/10 bg-white p-6">
            <h3 className="text-lg font-semibold text-ink-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{text}</p>
          </div>
        ))}
        <div className="awards-on-dark flex flex-col items-start rounded-xl bg-red-600 p-6 text-white">
          <h3 className="text-lg font-semibold">{caseCta.title}</h3>
          <p className="mb-5 mt-2 text-sm leading-relaxed">{caseCta.text}</p>
          <button type="button" data-awards-trigger="case" onClick={(event) => onAction('case', event.currentTarget)} className={`${BUTTON.outlineLight} mt-auto`}>{ACTIONS.submitCase}</button>
        </div>
      </div>
    </Section>
  )
}

export default function AwardsLanding() {
  const [noticeTarget, setNoticeTarget] = useState(null)
  const returnFocusRef = useRef(null)

  useEffect(() => scrollToHash(window.location.hash), [])

  const openNotice = useCallback((target, trigger) => {
    returnFocusRef.current = trigger
    setNoticeTarget(target)
  }, [])
  const closeNotice = useCallback(() => setNoticeTarget(null), [])

  return (
    <>
      <a className="skip-link" href="#main-content">{ACTIONS.skipToContent}</a>
      <AwardsHeader onAction={openNotice} />
      <main id="main-content" tabIndex="-1">
        <Hero onAction={openNotice} />
        <Categories onAction={openNotice} />
        <Calendar />
        <AwardsRegulation />
        <Awards onAction={openNotice} />
        <Section id="contato" kicker={CONTACT.kicker} title={CONTACT.title} description={CONTACT.description}>
          <div className="max-w-3xl"><AwardsContactForm /></div>
        </Section>
      </main>
      <div className="awards-on-dark bg-ink-900 text-white">
        <p className="mx-auto max-w-7xl border-b border-white/15 px-6 py-8 text-sm leading-relaxed text-white/75">{FOOTER_NOTE}</p>
        <SubFooter />
      </div>
      <PlatformNotice target={noticeTarget} appUrl={APP_URL} returnFocusTo={returnFocusRef} onClose={closeNotice} />
    </>
  )
}
