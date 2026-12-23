import { useCallback, useEffect, useRef, useState } from 'react'
import { ACTIONS, CATEGORY_LIST, CONTACT, CONTACT_ASIDE, REGULATION } from './awards-content.js'
import AwardsContactForm from './AwardsContactForm.jsx'
import AwardsFooter from './AwardsFooter.jsx'
import AwardsHeader from './AwardsHeader.jsx'
import AwardsRegulation from './AwardsRegulation.jsx'
import { findCategory } from './categories.js'
import CategoriesView from './CategoriesView.jsx'
import CategoryView from './CategoryView.jsx'
import { DEFAULT_API_URL, loadContestants } from './contestants.js'
import HomeView from './HomeView.jsx'
import { STATE_LEVEL } from './levels.js'
import { buildPlatformLinks, DEFAULT_APP_URL } from './links.js'
import PlatformNotice from './PlatformNotice.jsx'
import { loadResults } from './results.js'
import { parseRoute } from './routes.js'

const APP_URL = import.meta.env.VITE_UMMIX_APP_URL || DEFAULT_APP_URL
const API_URL = import.meta.env.VITE_UMMIX_API_URL || DEFAULT_API_URL
const LOGIN_URL = buildPlatformLinks(APP_URL, 'vote').login

const fetchContestants = () => loadContestants(API_URL)
const fetchResults = () => loadResults(import.meta.env.BASE_URL)

// status: 'loading' | 'ready' | 'missing' (the source answered that there is nothing yet) | 'error'.
function useCategories(load) {
  const [state, setState] = useState({ status: 'loading', categories: {} })

  useEffect(() => {
    let active = true
    load()
      .then((categories) => {
        if (active) setState(categories ? { status: 'ready', categories } : { status: 'missing', categories: {} })
      })
      .catch((error) => {
        console.error('Could not load the Ummix Awards data', error)
        if (active) setState({ status: 'error', categories: {} })
      })
    return () => {
      active = false
    }
  }, [load])

  return state
}

function viewTitle({ view, slug }) {
  if (view === 'category') return findCategory(slug).name
  return { categories: CATEGORY_LIST.title, regulation: REGULATION.title, contact: CONTACT.title }[view]
}

// Follows the #hash. After the first view, each change starts at the top (or at the linked section),
// takes the keyboard focus to the new content and names the page.
function useRoute(initialHash, mainRef) {
  const [route, setRoute] = useState(() => parseRoute(initialHash))
  const firstView = useRef(true)
  const homeTitle = useRef('')

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    homeTitle.current ||= document.title
    const title = viewTitle(route)
    document.title = title ? `${title} | Ummix Awards 2027` : homeTitle.current

    const section = route.anchor ? document.getElementById(route.anchor) : null
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else if (!firstView.current) window.scrollTo({ top: 0, behavior: 'instant' })
    if (!firstView.current) mainRef.current?.focus({ preventScroll: true })
    firstView.current = false
  }, [route, mainRef])

  return route
}

function ContactView() {
  return (
    <section className="aw-section" aria-labelledby="contato-title">
      <div className="aw-wrap">
        <div className="aw-head"><h1 id="contato-title">{CONTACT.title}</h1><p className="aw-just">{CONTACT.description}</p></div>
        <div className="aw-contact">
          <AwardsContactForm />
          <aside className="aw-rule"><h2>{CONTACT_ASIDE.title}</h2><p>{CONTACT_ASIDE.text} <a href="#regulamento">{ACTIONS.readRegulation}</a></p></aside>
        </div>
      </div>
    </section>
  )
}

export default function AwardsLanding({ initialHash }) {
  const mainRef = useRef(null)
  const returnFocusRef = useRef(null)
  const route = useRoute(initialHash, mainRef)
  const contestants = useCategories(fetchContestants)
  const results = useCategories(fetchResults)
  const [filters, setFilters] = useState({ audience: '', decision: '', level: '' })
  const [noticeTarget, setNoticeTarget] = useState(null)

  const openNotice = useCallback((target, trigger) => {
    returnFocusRef.current = trigger
    setNoticeTarget(target)
  }, [])
  const closeNotice = useCallback(() => setNoticeTarget(null), [])
  const onFilter = (change) => setFilters((current) => ({ ...current, ...change }))

  // The address of the skip link is not a view: it only moves the focus.
  const skipToContent = (event) => {
    event.preventDefault()
    mainRef.current?.focus()
  }

  return (
    <>
      <div className="aw-page">
        <a className="skip-link" href="#main-content" onClick={skipToContent}>{ACTIONS.skipToContent}</a>
        <AwardsHeader view={route.view === 'category' ? 'categories' : route.view} loginUrl={LOGIN_URL} onAction={openNotice} />
        <main id="main-content" ref={mainRef} tabIndex="-1">
          {route.view === 'home' ? <HomeView onAction={openNotice} /> : null}
          {route.view === 'categories' ? <CategoriesView filters={filters} onFilter={onFilter} /> : null}
          {route.view === 'category' ? (
            <CategoryView
              key={route.slug}
              category={findCategory(route.slug)}
              status={contestants.status}
              contestants={contestants.categories[route.slug]?.contestants ?? []}
              results={results}
              apiUrl={API_URL}
              level={filters.level || STATE_LEVEL}
              onLevel={(level) => onFilter({ level })}
              onAction={openNotice}
            />
          ) : null}
          {route.view === 'regulation' ? <AwardsRegulation /> : null}
          {route.view === 'contact' ? <ContactView /> : null}
        </main>
        <AwardsFooter onAction={openNotice} />
      </div>
      <PlatformNotice target={noticeTarget} appUrl={APP_URL} returnFocusTo={returnFocusRef} onClose={closeNotice} />
    </>
  )
}
