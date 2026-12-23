import { ACTIONS, CALENDAR, DELIVERY, FACTS, HERO, HOME, PRIZES } from './awards-content.js'
import { stepStatus, todayInBrasilia } from './calendar.js'
import HeroArt from './HeroArt.jsx'
import RichText from './RichText.jsx'

function CaseButton({ className, children = ACTIONS.submitCase, onAction }) {
  return (
    <button type="button" data-awards-trigger="case" className={className} onClick={(event) => onAction('case', event.currentTarget)}>{children}</button>
  )
}

function Hero({ onAction }) {
  return (
    <section id="inicio" className="aw-hero">
      <div className="aw-wrap">
        <div>
          <h1>{HERO.title}</h1>
          <p className="aw-hero-lead">{HERO.lead}</p>
          <div className="aw-actions">
            <a className="aw-btn aw-btn-primary" href="#categorias">{ACTIONS.seeCategories}</a>
            <CaseButton className="aw-btn aw-btn-light" onAction={onAction} />
          </div>
          <p className="aw-hero-event"><i aria-hidden="true" />{HERO.event}</p>
          <a className="aw-hero-prize" href="#reg-6"><b>{HERO.prize.value}</b><span>{HERO.prize.text}</span></a>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}

function Facts() {
  return (
    <div className="aw-facts">
      <ul className="aw-wrap">
        {FACTS.map(({ value, unit, label }) => (
          <li key={label}>
            <b>{value}{unit ? <em> {unit}</em> : null}</b>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Competitors({ onAction }) {
  const { title, text, cards } = HOME.competitors
  return (
    <section id="quem-concorre" className="aw-section" aria-labelledby="quem-concorre-title">
      <div className="aw-wrap">
        <div className="aw-head"><h2 id="quem-concorre-title">{title}</h2><p className="aw-just">{text}</p></div>
        <div className="aw-cards aw-cards-2">
          {cards.map((card) => (
            <div key={card.title} className={`aw-card ${card.highlight ? 'aw-card-red' : ''}`}>
              <p className="aw-card-number">{card.count}<small>{card.unit}</small></p>
              <h3>{card.title}</h3>
              <p className="aw-just">{card.text}</p>
              {card.submitsCase
                ? <CaseButton className="aw-card-link" onAction={onAction}>{ACTIONS.submitCaseLink}</CaseButton>
                : <a className="aw-card-link" href="#categorias">{card.link}</a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Calendar() {
  const today = todayInBrasilia()
  return (
    <section id="calendario" className="aw-section aw-section-white" aria-labelledby="calendario-title">
      <div className="aw-wrap">
        <div className="aw-head"><h2 id="calendario-title">{CALENDAR.title}</h2><p>{CALENDAR.text}</p></div>
        <ol className="aw-calendar">
          {CALENDAR.steps.map((step) => {
            const status = stepStatus(step, today)
            return (
              <li key={step.date} data-status={status}>
                <b>{step.date}</b>
                <span>{step.text}</span>
                {status === 'current' ? <em>{CALENDAR.current}</em> : null}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function LevelsAndVoters() {
  const { levels, voters } = HOME
  return (
    <div className="aw-section">
      <div className="aw-wrap aw-two">
        <section aria-labelledby="niveis-title">
          <h2 id="niveis-title">{levels.title}</h2>
          <p className="aw-lead aw-just">{levels.text}</p>
          <div className="aw-levels">
            <div><h3>{levels.city}</h3><ul>{levels.cities.map((city) => <li key={city}>{city}</li>)}</ul></div>
            {levels.items.map(({ name, text }) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
          </div>
        </section>
        <section aria-labelledby="quem-vota-title">
          <h2 id="quem-vota-title">{voters.title}</h2>
          <p className="aw-lead aw-just">{voters.text}</p>
          <div className="aw-weights" aria-hidden="true">
            {voters.groups.map(({ name, weight }) => <span key={name}>{weight}</span>)}
          </div>
          <ul className="aw-weights-legend">
            {voters.groups.map(({ name, weight, text }) => (
              <li key={name}><b>{name}<span className="sr-only"> ({weight})</span></b><p>{text}</p></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function Delivery() {
  return (
    <section className="aw-section" aria-labelledby="entrega-title">
      <div className="aw-wrap">
        <div className="aw-head"><h2 id="entrega-title">{DELIVERY.title}</h2><p className="aw-just"><RichText>{DELIVERY.text}</RichText></p></div>
        <div className="aw-cards aw-cards-3">
          {DELIVERY.cards.map((card) => (
            <div key={card.title} className={`aw-card ${card.highlight ? 'aw-card-red' : ''}`}>
              <p className="aw-card-number">{card.headline}</p>
              <h3>{card.title}</h3>
              <p className="aw-just">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Prizes() {
  return (
    <section id="premiacao" className="aw-section aw-section-white" aria-labelledby="premiacao-title">
      <div className="aw-wrap">
        <h2 id="premiacao-title">{PRIZES.title}</h2>
        <div className="aw-prizes">
          {PRIZES.items.map(({ title, text }) => <div key={title}><h3>{title}</h3><p className="aw-just">{text}</p></div>)}
        </div>
      </div>
    </section>
  )
}

export default function HomeView({ onAction }) {
  return (
    <>
      <Hero onAction={onAction} />
      <Facts />
      <Competitors onAction={onAction} />
      <Calendar />
      <LevelsAndVoters />
      <Delivery />
      <Prizes />
      <div className="aw-band">
        <div className="aw-wrap">
          <h2>{HOME.caseBand}</h2>
          <div className="aw-actions">
            <CaseButton className="aw-btn aw-btn-white" onAction={onAction} />
            <a className="aw-btn aw-btn-light" href="#regulamento">{ACTIONS.readRegulation}</a>
          </div>
        </div>
      </div>
    </>
  )
}
