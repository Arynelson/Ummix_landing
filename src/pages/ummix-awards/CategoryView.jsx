import { useRef } from 'react'
import { ACTIONS, CATEGORY, RESULTS } from './awards-content.js'
import { CATEGORIES } from './categories.js'
import { DecisionBadges } from './CategoriesView.jsx'
import Chips from './Chips.jsx'
import ContestantCards from './ContestantCards.jsx'
import { inLevel, isWideLevel, levelButtonLabel, levelLabel, LEVELS, levelsOf, NATIONAL_LEVEL, STATE_LEVEL } from './levels.js'
import Podium from './Podium.jsx'
import RichText from './RichText.jsx'
import { categoryHref } from './routes.js'

const AUDIENCES = [...new Set(CATEGORIES.map(({ audience }) => audience))]
const PEOPLE = new Set(['Profissionais', 'Ummix Ads'])

function CategoryNavigation({ category }) {
  const index = CATEGORIES.indexOf(category)
  const previous = CATEGORIES.at(index - 1)
  const next = CATEGORIES[(index + 1) % CATEGORIES.length]

  return (
    <nav className="aw-category-nav" aria-label={CATEGORY.jump}>
      <a href="#categorias">{CATEGORY.back}</a>
      <div>
        <a className="aw-arrow" href={categoryHref(previous.slug)} aria-label={`${CATEGORY.previous}: ${previous.name}`}>‹</a>
        <select aria-label={CATEGORY.jump} value={category.slug} onChange={(event) => { window.location.hash = categoryHref(event.target.value) }}>
          {AUDIENCES.map((audience) => (
            <optgroup key={audience} label={audience}>
              {CATEGORIES.filter((item) => item.audience === audience).map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
            </optgroup>
          ))}
        </select>
        <a className="aw-arrow" href={categoryHref(next.slug)} aria-label={`${CATEGORY.next}: ${next.name}`}>›</a>
      </div>
    </nav>
  )
}

function LevelChips({ levels, level, onLevel }) {
  if (levels.length < 2) return null
  return <Chips label={CATEGORY.chooseLevel} options={levels.map((value) => ({ value, label: levelButtonLabel(value) }))} value={level} onChange={onLevel} />
}

function pickLevel(levels, wanted) {
  if (levels.includes(wanted)) return wanted
  return [NATIONAL_LEVEL, STATE_LEVEL].find((level) => levels.includes(level)) ?? levels[0]
}

function Gate({ title, text, action, onAction }) {
  return (
    <div className="aw-gate">
      <div><h2>{title}</h2><p>{text}</p></div>
      <button type="button" data-awards-trigger={action} className="aw-btn aw-btn-primary" onClick={(event) => onAction(action, event.currentTarget)}>
        {action === 'vote' ? ACTIONS.vote : ACTIONS.submitCase}
      </button>
    </div>
  )
}

function CaseGuide() {
  const { title, items } = CATEGORY.caseGuide
  return <div className="aw-rule"><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>
}

function CaseCategory({ category, status, contestants, apiUrl, onAction }) {
  return (
    <>
      {contestants.length === 0 ? <p className="aw-callout"><b>{CATEGORY.caseWaiting}</b></p> : null}
      <Gate {...CATEGORY.caseGate} action="case" onAction={onAction} />
      <p className="aw-callout"><RichText>{CATEGORY.caseWindow}</RichText></p>
      <CaseGuide />
      {contestants.length > 0
        ? <ContestantCards status={status} contestants={contestants} apiUrl={apiUrl} categoryName={category.name} />
        : null}
    </>
  )
}

function VoteCategory({ category, status, contestants, apiUrl, level: wanted, onLevel, onAction }) {
  const levels = levelsOf(contestants)
  const level = pickLevel(levels, wanted)
  const visible = inLevel(contestants, level)

  return (
    <>
      <LevelChips levels={levels} level={level} onLevel={onLevel} />
      {levels.length > 1 ? <p className="aw-note">{CATEGORY.voteLevelNote(levelLabel(level))}</p> : null}
      <Gate {...CATEGORY.voteGate} action="vote" onAction={onAction} />
      <p className="aw-callout"><RichText>{CATEGORY.voteWindow}</RichText></p>
      {visible.length > 0 ? <p className="aw-note" role="status">{CATEGORY.contestantTotal(visible.length)}</p> : null}
      <ContestantCards status={status} contestants={visible} apiUrl={apiUrl} categoryName={category.name} person={PEOPLE.has(category.audience)} />
    </>
  )
}

function MixedCategory({ category, level: wanted, onLevel }) {
  const contestants = category.contestants.map(({ name, detail, cities }) => ({ id: name, displayName: name, roleTitle: detail, cities }))
  const levels = levelsOf(contestants)
  const level = pickLevel(levels, wanted)

  return (
    <>
      <LevelChips levels={levels} level={level} onLevel={onLevel} />
      <h2 className="aw-block-title">{CATEGORY.contestantsIn(levelLabel(level))}</h2>
      <p className="aw-note">{category.note}</p>
      <ContestantCards status="ready" contestants={inLevel(contestants, level)} categoryName={category.name} person={PEOPLE.has(category.audience)} />
    </>
  )
}

function ResultMessage({ results, result }) {
  if (results.status === 'loading') return <p className="aw-note" role="status">{RESULTS.loading}</p>
  if (results.status === 'error') return <p className="aw-callout" role="status">{RESULTS.error}</p>
  if (results.status === 'missing') return <div className="aw-callout"><h2>{RESULTS.missingTitle}</h2><p>{RESULTS.missingText}</p></div>
  return <p className="aw-callout">{result?.pending ?? RESULTS.pending}</p>
}

function DataCategory({ category, results, level: wanted, onLevel }) {
  const result = results.categories[category.slug]
  if (!result?.levels) return <ResultMessage results={results} result={result} />

  const levels = LEVELS.filter((level) => level in result.levels)
  const level = pickLevel(levels, wanted)
  return (
    <>
      <LevelChips levels={levels} level={level} onLevel={onLevel} />
      <h2 className="aw-block-title">{RESULTS.title(levelLabel(level))}</h2>
      <Podium key={level} winners={result.levels[level]} showDetail={isWideLevel(level)} />
      {result.note ? <p className="aw-note">{result.note}</p> : null}
    </>
  )
}

const BODY = { vote: VoteCategory, mixed: MixedCategory, data: DataCategory }

export default function CategoryView(props) {
  const { category } = props
  const ruleRef = useRef(null)
  const Body = category.submitsCase ? CaseCategory : BODY[category.decision]

  return (
    <section className="aw-section" aria-labelledby="categoria-title">
      <div className="aw-wrap">
        <CategoryNavigation category={category} />
        <div className="aw-category-head">
          <span className="aw-audience">{category.audience}</span>
          <h1 id="categoria-title">{category.name}</h1>
          <p>
            {category.criterion}.{' '}
            <button type="button" className="aw-text-button" onClick={() => ruleRef.current?.scrollIntoView()}>{CATEGORY.ruleLink}</button>
          </p>
          <DecisionBadges category={category} />
        </div>
        <Body {...props} />
        <div ref={ruleRef} className="aw-rule">
          <h2>{CATEGORY.rule}</h2>
          {category.rule.map(({ text, list }) => (list
            ? <ul key={list[0]}>{list.map((item) => <li key={item}><RichText>{item}</RichText></li>)}</ul>
            : <p key={text}><RichText>{text}</RichText></p>))}
        </div>
      </div>
    </section>
  )
}
