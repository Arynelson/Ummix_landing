import { REGULATION } from './awards-content.js'
import Section from './Section.jsx'

function RegulationTable({ caption, headers, rows }) {
  return (
    <div role="region" aria-label={caption} tabIndex="0" className="my-6 overflow-x-auto rounded-lg border border-ink-900/10">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <caption className="bg-ink-50 px-4 py-3 text-left font-semibold text-ink-900">{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => <th key={header} scope="col" className="border-t border-ink-900/10 px-4 py-3 font-semibold text-ink-900">{header}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')}>
              {row.map((cell, index) => <td key={headers[index]} className="border-t border-ink-900/10 px-4 py-3 align-top leading-relaxed text-ink-600">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// "2.3. Campanha do Ano: text" -> the numbered lead in bold.
function RegulationItem({ text }) {
  const [, lead, rest] = text.match(/^(\d[\d.]*\s[^:]{1,60}:)([\s\S]*)$/) ?? [null, '', text]
  return (
    <p className="mt-4 leading-relaxed text-ink-600">
      {lead ? <strong className="font-semibold text-ink-900">{lead}</strong> : null}{rest}
    </p>
  )
}

export default function AwardsRegulation() {
  return (
    <Section id="regulamento" kicker={REGULATION.kicker} title={REGULATION.title} description={REGULATION.version}>
      <div className="awards-regulation grid gap-3">
        {REGULATION.sections.map((section, index) => (
          <details key={section.id} id={section.id} open={index === 0} className="scroll-mt-24 rounded-xl border border-ink-900/10 bg-white">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-xl px-5 py-4 md:px-8">
              <h3 className="text-lg font-semibold text-ink-900">{section.title}</h3>
              <svg className="awards-chevron shrink-0 text-red-600 transition-transform" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <div className="max-w-4xl px-5 pb-6 md:px-8 md:pb-8">
              <p className="leading-relaxed text-ink-600">{section.intro}</p>
              {section.table ? <RegulationTable {...section.table} /> : null}
              {section.items.map((item) => <RegulationItem key={item.slice(0, 40)} text={item} />)}
            </div>
          </details>
        ))}
      </div>
    </Section>
  )
}
