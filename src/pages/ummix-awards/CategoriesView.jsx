import { CATEGORY_LIST } from './awards-content.js'
import { CATEGORIES, DECISIONS, entryText, levelsText } from './categories.js'
import Chips from './Chips.jsx'
import { CITY_SLUGS } from './contestants.js'
import { levelLabel, STATE_LEVEL } from './levels.js'
import RichText from './RichText.jsx'
import { categoryHref } from './routes.js'

const option = (value, label = value) => ({ value, label })
const AUDIENCES = [option('', CATEGORY_LIST.allAudiences), ...[...new Set(CATEGORIES.map(({ audience }) => audience))].map((audience) => option(audience))]
const DECISION_OPTIONS = [option('', CATEGORY_LIST.allDecisions), ...Object.entries(DECISIONS).map(([decision, { regulationLabel }]) => option(decision, regulationLabel))]
const LEVEL_OPTIONS = [option('', CATEGORY_LIST.allLevels), ...[...CITY_SLUGS, STATE_LEVEL].map((level) => option(level, levelLabel(level)))]

export function DecisionBadges({ category }) {
  return (
    <ul className="aw-badges">
      <li className={category.decision === 'vote' ? 'aw-badge-red' : undefined}>{DECISIONS[category.decision].label}</li>
      <li>{levelsText(category)}</li>
      <li>{entryText(category)}</li>
    </ul>
  )
}

// The filters live in the page state, so they are still there when the visitor comes back from a category.
export default function CategoriesView({ filters, onFilter }) {
  const { audience, decision } = filters
  // A level picked inside a category ("Nacional") may not be one of the options here.
  const level = LEVEL_OPTIONS.some(({ value }) => value === filters.level) ? filters.level : ''
  const visible = CATEGORIES.filter((category) => (!audience || category.audience === audience) && (!decision || category.decision === decision))

  return (
    <section className="aw-section" aria-labelledby="categorias-title">
      <div className="aw-wrap">
        <div className="aw-head"><h1 id="categorias-title">{CATEGORY_LIST.title}</h1><p className="aw-just">{CATEGORY_LIST.text}</p></div>
        <Chips label={CATEGORY_LIST.filters.audience} options={AUDIENCES} value={audience} onChange={(value) => onFilter({ audience: value })} />
        <Chips label={CATEGORY_LIST.filters.decision} options={DECISION_OPTIONS} value={decision} onChange={(value) => onFilter({ decision: value })} />
        <Chips label={CATEGORY_LIST.filters.level} options={LEVEL_OPTIONS} value={level} onChange={(value) => onFilter({ level: value })} />
        {level ? <p className="aw-note">{CATEGORY_LIST.levelHint(levelLabel(level))}</p> : null}

        {visible.length > 0 ? (
          <ul className="aw-grid">
            {visible.map((category) => (
              <li key={category.slug}>
                <a href={categoryHref(category.slug)}>
                  <span className="aw-audience">{category.audience}</span>
                  <h2>{category.name}</h2>
                  <p>{category.criterion}</p>
                  <DecisionBadges category={category} />
                  <span className="aw-open">{category.decision === 'vote' ? CATEGORY_LIST.openVote : CATEGORY_LIST.open}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : <p className="aw-note">{CATEGORY_LIST.empty}</p>}
        <p className="aw-note" role="status">{CATEGORY_LIST.total(visible.length)}</p>
        <p className="aw-callout aw-just"><RichText>{CATEGORY_LIST.indexNote}</RichText></p>
      </div>
    </section>
  )
}
