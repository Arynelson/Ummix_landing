import { Helmet } from 'react-helmet-async'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Footer from '../../components/Footer'
import Header from '../../components/Header'
import { Button } from '../../ds/components'
import { PLATFORM_SIGNUP } from '../../constants/urls'
import { getLocalizedPath, useLocale } from '../../LocaleProvider.jsx'
import { LABELS } from '../../i18n-labels.js'
import { NEWS, NEWS_PAGE_COPY, findNews, formatNewsDate, localizeNews } from './news-data.js'

const SITE = 'https://www.ummix.com.br'
const WHATSAPP = 'https://wa.me/551152004037'
const OG_LOCALES = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' }

// /noticias → lista; /noticias/<slug> → notícia (também com /en ou /es na frente).
// Slug desconhecido volta para a lista.
function slugFromPath(pathname) {
  const match = pathname.match(/^(?:\/(?:en|es))?\/noticias(?:\.html)?\/([a-z0-9-]+)\/?$/)
  return match ? match[1] : null
}

// canonical, og:url e hreflang da página no idioma atual e nos outros dois.
function LanguageAlternates({ locale, path }) {
  const url = (option) => `${SITE}${getLocalizedPath(option, path)}`
  return (
    <Helmet>
      <link rel="canonical" href={url(locale)} />
      <meta property="og:url" content={url(locale)} />
      <meta property="og:locale" content={OG_LOCALES[locale]} />
      <link rel="alternate" hrefLang="pt-BR" href={url('pt')} />
      <link rel="alternate" hrefLang="en" href={url('en')} />
      <link rel="alternate" hrefLang="es" href={url('es')} />
      <link rel="alternate" hrefLang="x-default" href={url('pt')} />
    </Helmet>
  )
}

function Kicker({ children, className = '' }) {
  return (
    <p className={`font-mono text-xs font-medium uppercase tracking-[0.08em] text-brand ${className}`}>{children}</p>
  )
}

// Notícia sem foto: arte da marca no mesmo formato 16:9.
function NewsArtwork({ item, large = false }) {
  return (
    <div
      data-theme="dark"
      className="relative flex aspect-[16/9] w-full flex-col justify-end overflow-hidden bg-ink-900 p-6 md:p-8"
      role="img"
      aria-label={item.title}
    >
      <span className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent opacity-30 blur-3xl" aria-hidden="true" />
      <p className="relative font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted">Ummix Ads</p>
      <p className={`relative mt-2 font-display font-extrabold leading-[1.05] tracking-tight text-strong ${large ? 'text-4xl md:text-6xl' : 'text-3xl'}`}>
        {item.artworkTitle ?? item.title}
      </p>
    </div>
  )
}

function NewsImage({ item, large = false }) {
  if (!item.image) return <NewsArtwork item={item} large={large} />
  return (
    <img
      src={item.image}
      alt={item.imageAlt}
      width="1600"
      height="900"
      loading={large ? 'eager' : 'lazy'}
      className="aspect-[16/9] w-full object-cover"
    />
  )
}

function NewsCard({ item, locale, copy, featured = false }) {
  const href = getLocalizedPath(locale, `/noticias/${item.slug}`)
  return (
    <article
      className={`group overflow-hidden rounded-[var(--radius-xl)] border border-line-subtle bg-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-[var(--shadow-md)] ${
        featured ? 'lg:grid lg:grid-cols-[1.25fr_1fr]' : 'flex flex-col'
      }`}
    >
      <a href={href} tabIndex="-1" aria-hidden="true" className="block overflow-hidden">
        <NewsImage item={item} large={featured} />
      </a>
      <div className={`flex flex-1 flex-col ${featured ? 'p-7 md:p-10' : 'p-6'}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Kicker>{item.kicker}</Kicker>
          <time dateTime={item.date} className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
            {formatNewsDate(item.date, locale)}
          </time>
        </div>
        <h2 className={`mt-3 font-display font-extrabold leading-tight tracking-tight text-strong ${featured ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'}`}>
          <a href={href} className="hover:text-brand">{item.title}</a>
        </h2>
        <p className="mt-3 text-pretty text-base leading-relaxed text-body">{item.summary}</p>
        <a href={href} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
          {copy.readMore}
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  )
}

function NewsList({ locale, copy }) {
  const [lead, ...rest] = NEWS.map((item) => localizeNews(item, locale))
  return (
    <>
      <Helmet>
        <title>{copy.metaTitle}</title>
        <meta name="description" content={copy.metaDescription} />
        <meta property="og:title" content={copy.metaTitle} />
      </Helmet>
      <LanguageAlternates locale={locale} path="/noticias" />
      <section data-theme="dark" className="bg-ink-900 px-6 pb-14 pt-32 text-strong md:px-16 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <Kicker>{copy.kicker}</Kicker>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-body md:text-xl">{copy.lead}</p>
        </div>
      </section>
      <section className="bg-sunken px-6 py-16 md:px-16 md:py-24" aria-label={copy.listLabel}>
        <div className="mx-auto max-w-6xl">
          <NewsCard item={lead} locale={locale} copy={copy} featured />
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <NewsCard key={item.slug} item={item} locale={locale} copy={copy} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function NewsArticle({ item, locale, copy }) {
  const others = NEWS.filter((other) => other.slug !== item.slug)
    .slice(0, 3)
    .map((other) => localizeNews(other, locale))
  return (
    <>
      <Helmet>
        <title>{`${item.title} | Ummix Ads`}</title>
        <meta name="description" content={item.summary} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={item.title} />
        <meta property="og:description" content={item.summary} />
        <meta property="og:image" content={item.image ? `${SITE}${item.image}` : `${SITE}/assets/og-image.png`} />
      </Helmet>
      <LanguageAlternates locale={locale} path={`/noticias/${item.slug}`} />
      <article>
        <header data-theme="dark" className="bg-ink-900 px-6 pb-12 pt-32 text-strong md:px-16 md:pb-16 md:pt-40">
          <div className="mx-auto max-w-3xl">
            <a href={getLocalizedPath(locale, '/noticias')} className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-strong">
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              {copy.backToList}
            </a>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1">
              <Kicker>{item.kicker}</Kicker>
              <time dateTime={item.date} className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                {formatNewsDate(item.date, locale)}
              </time>
            </div>
            <h1 className="mt-4 text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl">
              {item.title}
            </h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-body md:text-xl">{item.summary}</p>
          </div>
        </header>
        <div className="bg-page px-6 pb-20 md:px-16 md:pb-28">
          <div className="mx-auto max-w-3xl">
            <figure className="-mt-0 overflow-hidden rounded-[var(--radius-xl)] border border-line-subtle pt-0 md:mt-10">
              <NewsImage item={item} large />
            </figure>
            <div className="mt-10 space-y-6 text-pretty text-lg leading-relaxed text-body [hyphens:auto] md:text-justify">
              {item.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <aside data-theme="dark" className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-xl)] bg-ink-900 p-7 text-strong md:flex-row md:items-end md:p-9">
              <div className="max-w-md">
                <Kicker>{copy.ctaKicker}</Kicker>
                <p className="mt-3 font-display text-2xl font-extrabold leading-tight">{copy.ctaTitle}</p>
                <p className="mt-3 text-base leading-relaxed text-body">{copy.ctaText}</p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto">
                <Button href={PLATFORM_SIGNUP} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">
                  {copy.ctaSignup}
                </Button>
                <Button href={WHATSAPP} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
                  {copy.ctaWhatsapp}
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </article>
      <section className="border-t border-line-subtle bg-sunken px-6 py-16 md:px-16 md:py-20" aria-labelledby="more-news">
        <div className="mx-auto max-w-6xl">
          <h2 id="more-news" className="font-display text-2xl font-extrabold tracking-tight text-strong md:text-3xl">{copy.moreNews}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {others.map((other) => (
              <NewsCard key={other.slug} item={other} locale={locale} copy={copy} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function NewsPage() {
  const { locale } = useLocale()
  const labels = LABELS[locale]
  const copy = NEWS_PAGE_COPY[locale]
  const found = findNews(slugFromPath(window.location.pathname))
  return (
    <>
      <Header active="/noticias" surface="overlay" />
      <a className="skip-link" href="#main-content">{labels.skipToContent}</a>
      <main id="main-content" tabIndex="-1">
        {found ? (
          <NewsArticle item={localizeNews(found, locale)} locale={locale} copy={copy} />
        ) : (
          <NewsList locale={locale} copy={copy} />
        )}
      </main>
      <Footer />
    </>
  )
}
