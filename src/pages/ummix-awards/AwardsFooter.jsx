import { Logo } from '../../ds/components'
import { ACTIONS, FOOTER } from './awards-content.js'

export default function AwardsFooter({ onAction }) {
  return (
    <footer className="aw-footer">
      <div className="aw-wrap">
        <div>
          <a href="#inicio" aria-label={ACTIONS.home}><Logo variant="branca" height={20} /></a>
          <p>{FOOTER.organizer}</p>
        </div>
        <div>
          <h2>{FOOTER.award}</h2>
          <a href="#categorias">Categorias</a>
          <a href="#regulamento">Regulamento</a>
          <button type="button" data-awards-trigger="vote" onClick={(event) => onAction('vote', event.currentTarget)}>{ACTIONS.vote}</button>
        </div>
        <div>
          <h2>{FOOTER.takePart}</h2>
          <button type="button" data-awards-trigger="case" onClick={(event) => onAction('case', event.currentTarget)}>{ACTIONS.submitCase}</button>
          <a href="#contato">{ACTIONS.contact}</a>
          <a href="/">{FOOTER.site}</a>
        </div>
      </div>
    </footer>
  )
}
