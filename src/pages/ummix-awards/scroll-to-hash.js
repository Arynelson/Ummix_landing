// React adds the sections after the browser has already looked for the #hash of a direct link,
// so the page has to jump to it once by itself.
export function scrollToHash(hash, doc = document) {
  const id = hash.slice(1)
  if (id) doc.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
}
