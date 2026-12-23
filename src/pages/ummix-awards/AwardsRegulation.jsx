import { REGULATION } from './awards-content.js'

function RegulationTable({ caption, headers, rows }) {
  // Narrow screens stack the cells: each one shows the name of its column.
  return (
    <table className={headers.length > 2 || caption === 'Públicos do prêmio' ? 'aw-stack' : undefined}>
      <caption className="sr-only">{caption}</caption>
      <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join('|')}>{row.map((cell, index) => <td key={headers[index]} data-label={headers[index]}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

// "2.3. Campanha do Ano: text" -> the numbered lead in bold.
function RegulationText({ text }) {
  const [, lead, rest] = text.match(/^(\d[\d.]*\s[^:]{1,60}:)([\s\S]*)$/) ?? [null, '', text]
  return <p>{lead ? <b>{lead}</b> : null}{rest}</p>
}

function Block({ block }) {
  if (block.table) return <RegulationTable {...block.table} />
  if (block.list) return <ul>{block.list.map((item) => <li key={item}>{item}</li>)}</ul>
  return <RegulationText text={block.text} />
}

export default function AwardsRegulation() {
  return (
    <section className="aw-section" aria-labelledby="regulamento-title">
      <div className="aw-wrap">
        <div className="aw-head"><h1 id="regulamento-title">{REGULATION.title}</h1></div>
        <div className="aw-regulation">
          <nav aria-label="Itens do regulamento">
            {REGULATION.sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
          <div className="aw-just">
            <span className="aw-version">{REGULATION.version}</span>
            {REGULATION.sections.map(({ id, title, blocks }) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>{title}</h2>
                {blocks.map((block, index) => <Block key={index} block={block} />)}
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
