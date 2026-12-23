const BRASILIA_DATE = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' })

// "2027-01-01", in the award time zone whatever the time zone of the visitor.
export const todayInBrasilia = (now = new Date()) => BRASILIA_DATE.format(now)

export function stepStatus({ start, end }, today) {
  if (today > end) return 'done'
  return today >= start ? 'current' : 'next'
}
