import { useEffect, useRef } from 'react'
import { PLATFORM_NOTICE } from './awards-content.js'
import { buildPlatformLinks } from './links.js'

const FOCUSABLE = 'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'

// RF-02: notice shown before leaving to the platform. Native modal <dialog>: focus moves in,
// the rest of the page becomes inert, Tab cycles inside, Esc closes and focus returns to the trigger.
export default function PlatformNotice({ target, appUrl, returnFocusTo, onClose }) {
  const dialogRef = useRef(null)
  const isOpen = target === 'vote' || target === 'case'
  const links = isOpen ? buildPlatformLinks(appUrl, target) : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !isOpen) return undefined

    if (!dialog.open) dialog.showModal()
    dialog.querySelector('[data-autofocus]')?.focus()

    const trapFocus = (event) => {
      if (event.key !== 'Tab') return
      const controls = Array.from(dialog.querySelectorAll(FOCUSABLE))
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (!controls.includes(document.activeElement)) {
        event.preventDefault()
        first?.focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    dialog.addEventListener('keydown', trapFocus)

    return () => {
      dialog.removeEventListener('keydown', trapFocus)
      if (dialog.open) dialog.close()
      returnFocusTo?.current?.focus?.()
    }
  }, [isOpen, target, returnFocusTo])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="awards-notice-title"
      aria-describedby="awards-notice-text"
      className="awards-notice m-auto w-[calc(100%-2rem)] max-w-lg rounded-[20px] bg-white p-0 text-ink-900 shadow-2xl"
      onCancel={(event) => {
        // Esc: let React state drive the close so focus is restored in one place.
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      {isOpen ? (
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full text-ink-900 transition-colors hover:bg-ink-50"
            aria-label={PLATFORM_NOTICE.close}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <h2 id="awards-notice-title" className="pr-12 text-2xl font-bold leading-tight">
            {PLATFORM_NOTICE.title[target]}
          </h2>
          <p id="awards-notice-text" className="mt-3 text-base leading-relaxed text-ink-600">
            {PLATFORM_NOTICE.text[target]}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={links.login}
              data-autofocus
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg border-[1.5px] border-ink-900 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-ink-900 hover:text-white"
            >
              {PLATFORM_NOTICE.login}
            </a>
            <a
              href={links.signup}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              {PLATFORM_NOTICE.signup}
            </a>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
