import { useState } from 'react'
import { RESULTS } from './awards-content.js'
import { initials } from './contestants.js'

const MEDAL_KEYS = ['gold', 'silver', 'bronze']

function CompanyLogo({ company }) {
  const [failed, setFailed] = useState(false)
  if (!company.logo || failed) return <span className="aw-logo" aria-hidden="true">{initials(company.name)}</span>
  // The name is written next to the logo.
  return <span className={`aw-logo ${company.logoOnDark ? 'aw-logo-dark' : ''}`}><img src={company.logo} alt="" onError={() => setFailed(true)} /></span>
}

function Together({ label, company }) {
  return company ? <span className="aw-together">{label}: {company.name}</span> : null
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
            <CompanyLogo company={winner} />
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
