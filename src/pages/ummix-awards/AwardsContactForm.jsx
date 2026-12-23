import { useEffect, useRef, useState } from 'react'
import { pushDataLayerEvent } from '../../services/analytics'
import { submitForm } from '../../services/formSubmit'
import { CONTACT } from './awards-content.js'
import { BUTTON } from './button-styles.js'
import { buildContactPayload, INITIAL_CONTACT } from './contact.js'

const FIELD = 'min-h-12 w-full rounded-lg border border-ink-900/50 bg-white px-4 text-base text-ink-900'
const LABEL = 'mb-2 block text-sm font-semibold text-ink-900'

export default function AwardsContactForm() {
  const [form, setForm] = useState(INITIAL_CONTACT)
  const [status, setStatus] = useState('idle')
  const [restarted, setRestarted] = useState(false)
  const successRef = useRef(null)
  const { fields } = CONTACT

  // The submit button leaves the page on success: move focus to the confirmation.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  // The confirmation leaves the page too: autoFocus on the new form keeps the keyboard position.
  const startAnother = () => {
    setRestarted(true)
    setStatus('idle')
  }

  const updateField = ({ target: { name, value } }) => setForm((current) => ({ ...current, [name]: value }))

  const onSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')
    try {
      await submitForm(buildContactPayload(form))
    } catch (error) {
      console.error('Awards contact form failed', error)
      setStatus('error')
      return
    }
    pushDataLayerEvent('ummix_lead_submitted', { form_name: 'awards_contact', page_type: 'ummix-awards', language: 'pt-BR' })
    setForm(INITIAL_CONTACT)
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-ink-900/10 bg-white p-6 sm:p-8">
        <div ref={successRef} tabIndex="-1" role="status">
          <h3 className="text-xl font-semibold">{CONTACT.successTitle}</h3>
          <p className="mt-2 text-ink-600">{CONTACT.successText}</p>
        </div>
        <button type="button" onClick={startAnother} className={`${BUTTON.outlineDark} mt-6`}>{CONTACT.sendAnother}</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-5 rounded-xl border border-ink-900/10 bg-white p-6 sm:grid-cols-2 sm:p-8">
      <div>
        <label htmlFor="awards-contact-name" className={LABEL}>{fields.name}</label>
        <input id="awards-contact-name" name="name" value={form.name} onChange={updateField} required maxLength="200" autoComplete="name" autoFocus={restarted} className={FIELD} />
      </div>
      <div>
        <label htmlFor="awards-contact-email" className={LABEL}>{fields.email}</label>
        <input id="awards-contact-email" name="email" type="email" value={form.email} onChange={updateField} required maxLength="254" autoComplete="email" className={FIELD} />
      </div>
      <div>
        <label htmlFor="awards-contact-company" className={LABEL}>{fields.company}</label>
        <input id="awards-contact-company" name="company" value={form.company} onChange={updateField} maxLength="200" autoComplete="organization" className={FIELD} />
      </div>
      <div>
        <label htmlFor="awards-contact-subject" className={LABEL}>{fields.subject}</label>
        <select id="awards-contact-subject" name="subject" value={form.subject} onChange={updateField} required className={FIELD}>
          <option value="">{fields.subjectPlaceholder}</option>
          {CONTACT.subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="awards-contact-message" className={LABEL}>{fields.message}</label>
        {/* The PHP endpoint limits the message to 3000 bytes; accented letters take two. */}
        <textarea id="awards-contact-message" name="message" value={form.message} onChange={updateField} required maxLength="1500" rows="5" className={`${FIELD} py-3`} />
      </div>
      <div className="awards-honeypot" aria-hidden="true">
        <label htmlFor="awards-contact-website">{fields.honeypot}</label>
        <input id="awards-contact-website" name="website" value={form.website} onChange={updateField} tabIndex="-1" autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        {status === 'error' ? <p role="alert" className="mb-4 text-sm font-semibold text-red-600">{CONTACT.error}</p> : null}
        <button type="submit" disabled={status === 'submitting'} className={`${BUTTON.primary} disabled:cursor-not-allowed disabled:opacity-70`}>
          {status === 'submitting' ? CONTACT.submitting : CONTACT.submit}
        </button>
      </div>
    </form>
  )
}
