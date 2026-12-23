import { Logo } from '../../ds/components'
import { ACTIONS, NAVIGATION } from './awards-content.js'

// Own top bar: the shared Header links to /en and /es versions this page does not have,
// and has no place for the "Inscrever case" and "Votar" actions (RF-01).
export default function AwardsHeader({ view, loginUrl, onAction }) {
  return (
    <header className="aw-header">
      <div className="aw-wrap aw-bar">
        <a className="aw-brand" href="#inicio" aria-label={ACTIONS.home}>
          <Logo variant="branca" height={20} />
          <span>{ACTIONS.edition}</span>
        </a>
        <nav className="aw-menu aw-scroll" aria-label={ACTIONS.pageNavigation}>
          {NAVIGATION.map((item) => (
            <a key={item.href} href={item.href} aria-current={item.view === view ? 'page' : undefined}>{item.label}</a>
          ))}
          <button type="button" data-awards-trigger="case" onClick={(event) => onAction('case', event.currentTarget)}>{ACTIONS.submitCase}</button>
          <button type="button" data-awards-trigger="vote" onClick={(event) => onAction('vote', event.currentTarget)}>{ACTIONS.vote}</button>
        </nav>
        <a className="aw-login" href={loginUrl}>{ACTIONS.login}</a>
      </div>
    </header>
  )
}
