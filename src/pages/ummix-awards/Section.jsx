export default function Section({ id, kicker, title, description, muted = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 px-5 py-16 md:px-10 md:py-24 ${muted ? 'bg-ink-50' : 'bg-white'}`}>
      <div className="mx-auto max-w-6xl">
        <p className="awards-kicker">{kicker}</p>
        <h2 id={`${id}-title`} className="mt-3 text-balance text-3xl font-semibold leading-tight text-ink-900 md:text-4xl">{title}</h2>
        {description ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-600 md:text-lg">{description}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
