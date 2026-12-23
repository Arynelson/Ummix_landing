import { useEffect, useRef, useState } from 'react'
import { Logo } from '../../ds/components'
import { ACTIONS, NAVIGATION } from './awards-content.js'
import { BUTTON } from './button-styles.js'

// Own top bar: the shared Header links to /en and /es versions this page does not have,
// and has no place for the "Votar" and "Inscrever case" actions (RF-01).
export default function AwardsHeader({ onAction }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const openFromMenu = () => {
    setMenuOpen(false)
    // The menu item is gone when the notice closes, so focus returns to the menu button.
    onAction('case', menuButtonRef.current)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-900/10 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <a href="/" aria-label={ACTIONS.home} className="flex min-h-11 shrink-0 items-center">
          <Logo variant="vermelha" height={28} />
        </a>

        <nav aria-label={ACTIONS.pageNavigation} className="hidden items-center gap-5 text-sm font-semibold xl:flex">
          {NAVIGATION.map(({ href, label }) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center text-ink-900 transition-colors hover:text-red-600">{label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button type="button" data-awards-trigger="case" onClick={(event) => onAction('case', event.currentTarget)} className={`${BUTTON.outlineDark} max-sm:hidden`}>{ACTIONS.submitCase}</button>
          <button type="button" data-awards-trigger="vote" onClick={(event) => onAction('vote', event.currentTarget)} className={BUTTON.primary}>{ACTIONS.vote}</button>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? ACTIONS.closeMenu : ACTIONS.openMenu}
            aria-expanded={menuOpen}
            aria-controls="awards-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-lg border border-ink-900/30 text-ink-900 xl:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id="awards-menu" aria-label={ACTIONS.pageNavigation} hidden={!menuOpen} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink-900/10 bg-white px-4 py-3 shadow-lg xl:hidden">
        {NAVIGATION.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-ink-900 hover:bg-ink-50">{label}</a>
        ))}
        <button type="button" data-awards-trigger="case" onClick={openFromMenu} className={`${BUTTON.outlineDark} mt-2 w-full sm:hidden`}>{ACTIONS.submitCase}</button>
      </nav>
    </header>
  )
}
