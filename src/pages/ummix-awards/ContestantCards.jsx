import { useState } from 'react'
import { CATEGORY } from './awards-content.js'
import CompanyLogo from './CompanyLogo.jsx'
import { cityLabel, fileUrl, initials } from './contestants.js'
import { companyLogos } from './logos.js'

function Photo({ url, name, person }) {
  const [failed, setFailed] = useState(false)
  const className = `aw-photo ${person ? 'aw-photo-person' : ''}`

  if (!url || failed) return <span className={className} aria-hidden="true">{initials(name)}</span>
  return (
    <span className={className}>
      <img src={url} alt={`${CATEGORY.photoAlt} ${name}`} loading="lazy" onError={() => setFailed(true)} />
    </span>
  )
}

function Media({ url, type, description }) {
  if (!url) return null

  // preload="none": each file goes through the API, so it is only requested when someone presses play.
  if (type?.startsWith('video/')) {
    return <video controls preload="none" playsInline src={url} aria-label={`${CATEGORY.video}: ${description}`}>{CATEGORY.noMediaSupport}</video>
  }
  return <audio controls preload="none" src={url} aria-label={`${CATEGORY.audio}: ${description}`}>{CATEGORY.noMediaSupport}</audio>
}

function ContestantCard({ contestant, apiUrl, person }) {
  // A person keeps the photo (or initials) and shows where they work; a piece shows the logo of its company.
  const { displayName, roleTitle, companyName, title, durationSeconds, cities, photoUrl, mediaUrl, mediaType } = contestant
  const role = [roleTitle, companyName === displayName ? null : companyName].filter(Boolean).join(' · ')
  const piece = [title, durationSeconds ? `${durationSeconds} ${CATEGORY.seconds}` : null].filter(Boolean).join(' · ')
  const photo = fileUrl(apiUrl, photoUrl)
  const logos = companyLogos(companyName ?? displayName)

  return (
    <li data-contestant>
      <div className="aw-contestant">
        {person || photo
          ? <Photo url={photo} name={displayName} person={person} />
          : <CompanyLogo logo={logos[0]} fallback={<Photo name={displayName} />} />}
        <div>
          <b>{displayName}</b>
          {role ? <span>{role}</span> : null}
          {piece ? <span>{piece}</span> : null}
          {cities?.length > 0 ? <span>{cities.map(cityLabel).join(', ')}</span> : null}
          {person && logos.length > 0 ? <div className="aw-company-logos">{logos.map((logo) => <CompanyLogo key={logo.name} logo={logo} />)}</div> : null}
        </div>
      </div>
      <Media url={fileUrl(apiUrl, mediaUrl)} type={mediaType} description={[displayName, title].filter(Boolean).join(', ')} />
    </li>
  )
}

function pauseOthers(event) {
  for (const player of event.currentTarget.querySelectorAll('audio, video')) {
    if (player !== event.target) player.pause()
  }
}

// status: 'loading' | 'ready' | 'error' (PD-14: failure and empty category show the same text).
export default function ContestantCards({ status, contestants, apiUrl, categoryName, person = false }) {
  if (status === 'loading') return <p className="aw-note">{CATEGORY.loadingContestants}</p>
  if (status === 'error' || !contestants?.length) return <p className="aw-callout"><b>{CATEGORY.noContestants}</b></p>

  return (
    <ul className="aw-contestants" aria-label={`${CATEGORY.contestants}: ${categoryName}`} onPlayCapture={pauseOthers}>
      {contestants.map((contestant) => <ContestantCard key={contestant.id} contestant={contestant} apiUrl={apiUrl} person={person} />)}
    </ul>
  )
}
