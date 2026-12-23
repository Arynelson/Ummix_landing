import { useState } from 'react'
import { CATEGORIES } from './awards-content.js'
import { BUTTON } from './button-styles.js'
import { cityLabel, fileUrl, initials } from './contestants.js'

const { labels } = CATEGORIES
const INITIAL_VISIBLE = 6

function Photo({ url, name }) {
  const [failed, setFailed] = useState(false)

  if (!url || failed) {
    return (
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-ink-50 font-semibold text-red-600" aria-hidden="true">
        {initials(name)}
      </span>
    )
  }

  return (
    <img
      src={url}
      alt={`${labels.photoAlt} ${name}`}
      width="64"
      height="64"
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-16 w-16 shrink-0 rounded-lg object-cover"
    />
  )
}

function Media({ url, type, description }) {
  if (!url) return null

  // preload="none": each file goes through the API, so it is only requested when someone presses play.
  if (type?.startsWith('video/')) {
    return (
      <video controls preload="none" playsInline src={url} aria-label={`${labels.video}: ${description}`} className="mt-4 aspect-video w-full rounded-lg bg-ink-900">
        {labels.noMediaSupport}
      </video>
    )
  }

  return (
    <audio controls preload="none" src={url} aria-label={`${labels.audio}: ${description}`} className="mt-4 w-full">
      {labels.noMediaSupport}
    </audio>
  )
}

function ContestantCard({ contestant, apiUrl }) {
  const { displayName, roleTitle, companyName, title, durationSeconds, cities, photoUrl, mediaUrl, mediaType } = contestant
  const role = [roleTitle, companyName].filter(Boolean).join(' • ')
  const piece = [title, durationSeconds ? `${durationSeconds} ${labels.seconds}` : null].filter(Boolean).join(' • ')

  return (
    <li data-contestant className="flex min-w-0 flex-col rounded-xl border border-ink-900/10 bg-white p-4">
      <div className="flex items-start gap-4">
        <Photo url={fileUrl(apiUrl, photoUrl)} name={displayName} />
        <div className="min-w-0">
          <p className="break-words font-semibold leading-snug text-ink-900">{displayName}</p>
          {role ? <p className="mt-1 break-words text-sm text-ink-600">{role}</p> : null}
          {piece ? <p className="mt-1 break-words text-sm text-ink-600">{piece}</p> : null}
        </div>
      </div>
      <Media url={fileUrl(apiUrl, mediaUrl)} type={mediaType} description={[displayName, title].filter(Boolean).join(', ')} />
      {cities?.length > 0 ? (
        <p className="mt-auto pt-4 text-sm text-ink-600">
          <span className="font-semibold">{labels.cities}:</span> {cities.map(cityLabel).join(', ')}
        </p>
      ) : null}
    </li>
  )
}

// status: 'loading' | 'ready' | 'error' (PD-14: failure and empty category show the same text).
export default function ContestantCards({ status, contestants, apiUrl, categoryName }) {
  const [expanded, setExpanded] = useState(false)

  if (status === 'loading') return <p className="text-ink-600">{labels.loading}</p>
  if (status === 'error' || !contestants?.length) {
    return <p className="font-semibold text-ink-900">{labels.empty}</p>
  }

  const visible = expanded ? contestants : contestants.slice(0, INITIAL_VISIBLE)

  return (
    <>
      <ul aria-label={`${labels.contestants}: ${categoryName}`} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((contestant) => (
          <ContestantCard key={contestant.id} contestant={contestant} apiUrl={apiUrl} />
        ))}
      </ul>
      {contestants.length > INITIAL_VISIBLE ? (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded((open) => !open)} className={`${BUTTON.outlineDark} mt-5`}>
          {expanded ? labels.showLess : labels.showAll(contestants.length)}
        </button>
      ) : null}
    </>
  )
}
