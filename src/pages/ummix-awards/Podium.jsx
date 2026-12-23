import { RESULTS } from './awards-content.js'
import CompanyLogo from './CompanyLogo.jsx'
import { initials } from './contestants.js'
import { companyLogos } from './logos.js'

const MEDAL_KEYS = ['gold', 'silver', 'bronze']

function Together({ label, company }) {
  if (!company) return null
  return <span className="aw-together">{label} <CompanyLogo logo={companyLogos(company)[0]} alt={company} fallback={company} /></span>
}

function Cup() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
      <path d="M12 14v3M8.5 20h7M9.5 17h5v3h-5z" />
    </svg>
  )
}

// Read in order (1st, 2nd, 3rd); on wide screens the CSS puts the 1st place in the middle.
export default function Podium({ winners, showDetail }) {
  return (
    <ol className="aw-podium">
      {winners.map((winner, index) => (
        <li key={winner.name} className={`aw-${MEDAL_KEYS[index]}`} data-place={index + 1} data-name={winner.name}>
          <div className="aw-winner">
            {index === 0 ? <span className="aw-winner-trophy">{RESULTS.trophy}</span> : null}
            <CompanyLogo logo={companyLogos(winner.name)[0]} fallback={<span className="aw-logo" aria-hidden="true">{initials(winner.name)}</span>} />
            <b>{winner.name}</b>
            {showDetail && winner.detail ? <span>{winner.detail}</span> : null}
            <Together label={RESULTS.agency} company={winner.agency} />
            <Together label={RESULTS.partner} company={winner.partner} />
          </div>
          <div className="aw-step"><Cup /><b>{RESULTS.place(index + 1)}</b><span>{RESULTS.medals[index]}</span></div>
        </li>
      ))}
    </ol>
  )
}
