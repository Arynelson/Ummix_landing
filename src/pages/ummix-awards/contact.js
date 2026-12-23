// Payload of the "Fale com a organização" form, accepted by public/api/site-form.php (spec 035, RF-01).
export const CONTACT_FORM_TYPE = 'awards_contact'

export const INITIAL_CONTACT = { name: '', email: '', company: '', subject: '', message: '', website: '' }

export function buildContactPayload(form) {
  const payload = { _form_type: CONTACT_FORM_TYPE }
  for (const field of Object.keys(INITIAL_CONTACT)) payload[field] = String(form[field] ?? '').trim()
  return payload
}
