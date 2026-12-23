// Links from the landing to the Ummix Ads platform (spec 035, RF-02 and section 7.2).
export const DEFAULT_APP_URL = 'https://app.ummix.com.br'
export const SIGNUP_ORIGIN = 'ummix-awards-2027'

const REDIRECTS = {
  vote: '/awards',
  case: '/awards/case',
}

export function buildPlatformLinks(appUrl, target) {
  const redirect = REDIRECTS[target]
  if (!redirect) throw new Error(`Unknown platform link target: ${target}`)

  const base = String(appUrl || DEFAULT_APP_URL).trim().replace(/\/+$/, '')

  return {
    login: `${base}/login?redirect=${redirect}`,
    signup: `${base}/signup?origem=${SIGNUP_ORIGIN}&redirect=${redirect}`,
  }
}
