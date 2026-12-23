import { useState } from 'react'

// alt="" when the name is written next to the logo.
export default function CompanyLogo({ logo, alt = '', fallback = null }) {
  const [failed, setFailed] = useState(false)
  if (!logo || failed) return fallback
  return (
    <span className={`aw-logo ${logo.onDark ? 'aw-logo-dark' : ''}`}>
      <img src={logo.url} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    </span>
  )
}
