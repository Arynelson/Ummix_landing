#!/usr/bin/env node
// Checks the built /awards page (spec 035, T-01 and T-02). Run after `npm run build`.

import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outputDir = resolve(process.cwd(), process.argv[2] || 'dist')
const htmlPath = resolve(outputDir, 'awards.html')
const failures = []

const NOTICE_TEXT = 'Para votar, você precisa de uma conta na Ummix Ads. Quem ainda não tem se cadastra grátis, em poucos minutos.'
const CASE_NOTICE_TEXT = 'Para inscrever um case, você precisa de uma conta na Ummix Ads. Quem ainda não tem se cadastra grátis, em poucos minutos.'

function decodeEscapes(source) {
  return source.replace(/\\u\{([0-9a-fA-F]+)\}|\\u([0-9a-fA-F]{4})/g, (_, braced, plain) =>
    String.fromCodePoint(parseInt(braced ?? plain, 16)))
}

function check(condition, message) {
  if (!condition) failures.push(message)
}

if (!existsSync(htmlPath)) {
  console.error(`Built page not found: ${htmlPath}. Run npm run build first.`)
  process.exit(1)
}

const html = readFileSync(htmlPath, 'utf8')
check(/<html lang="pt-BR">/.test(html), 'awards.html must declare lang="pt-BR"')
check(html.includes('<link rel="canonical" href="https://www.ummix.com.br/awards"'), 'canonical URL /awards is missing')

// Entry script and its preloaded chunks.
const scriptPaths = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)].map((match) => match[1])
check(scriptPaths.length > 0, 'no JS bundle referenced by awards.html')

const bundle = decodeEscapes(scriptPaths
  .map((path) => resolve(outputDir, `.${path}`))
  .filter((path) => existsSync(path))
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n'))

const requiredInBundle = [
  ['"Votar" button label', 'Votar'],
  ['"Inscrever case" button label', 'Inscrever case'],
  ['vote notice text', NOTICE_TEXT],
  ['case notice text', CASE_NOTICE_TEXT],
  ['"Já tenho conta" action', 'Já tenho conta'],
  ['"Criar conta grátis" action', 'Criar conta grátis'],
  ['login link pattern', '/login?redirect='],
  ['signup link pattern', '/signup?origem='],
  ['signup origin', 'ummix-awards-2027'],
  ['case redirect', '/awards/case'],
  ['platform notice dialog', 'awards-notice-title'],
  ['contestants API path', '/awards/2027/public/contestants'],
  ['empty state text', 'Concorrentes em breve'],
  ['results file path', 'awards-resultados-2027'],
  ['text shown before the results', 'Resultado em 1º de janeiro'],
  ['contact form type', 'awards_contact'],
]
for (const [label, needle] of requiredInBundle) {
  check(bundle.includes(needle), `bundle is missing the ${label}: ${needle}`)
}

check(/vote:\s*["'`]\/awards["'`]/.test(bundle), 'the "Votar" link must return to /awards on the platform')

// The results are uploaded by hand on January 1st: they must never travel with the build (spec 035, D-31).
check(!existsSync(resolve(outputDir, 'awards-resultados-2027')), 'dist must not have the awards-resultados-2027 folder')

const htaccessPath = resolve(outputDir, '.htaccess')
check(existsSync(htaccessPath) && readFileSync(htaccessPath, 'utf8').includes('RewriteRule ^awards/?$ /awards.html [L]'),
  'dist/.htaccess is missing the /awards rewrite rule')

const sitemapPath = resolve(outputDir, 'sitemap.xml')
check(existsSync(sitemapPath) && readFileSync(sitemapPath, 'utf8').includes('<loc>https://www.ummix.com.br/awards</loc>'),
  'dist/sitemap.xml is missing /awards')

const formPath = resolve(outputDir, 'api', 'site-form.php')
check(existsSync(formPath) && readFileSync(formPath, 'utf8').includes("'awards_contact' =>"),
  'dist/api/site-form.php does not accept _form_type awards_contact')

if (failures.length > 0) {
  console.error('Ummix Awards page check failed:')
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exit(1)
}

console.log(`Ummix Awards page verified: ${scriptPaths.length} bundle(s), notice text, links, hosting rule, sitemap and contact form type.`)
