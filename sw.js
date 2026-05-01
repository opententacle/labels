import { makeBadge, setLogoContent, extractLogoContent } from '/lib/badges.js'

// Fetch and cache logo content on first badge request
let logoReady = null
function ensureLogo() {
  if (!logoReady) {
    logoReady = fetch('/badges/svg/logo.svg')
      .then(r => r.text())
      .then(text => setLogoContent(extractLogoContent(text)))
      .catch(() => {})
  }
  return logoReady
}

const BADGE_RE = /^\/(badge|seal|strip|compound)\/(.+)$/

self.addEventListener('fetch', event => {
  const { pathname } = new URL(event.request.url)
  const m = pathname.match(BADGE_RE)
  if (!m) return

  // Let navigation requests fall through to 404.html (which shows a nice badge page).
  // Only intercept sub-resource requests so <img src="…"> works with the right content-type.
  if (event.request.destination === 'document') return

  event.respondWith((async () => {
    await ensureLogo()
    const [, style, raw] = m
    const svg = makeBadge(style, decodeURIComponent(raw))
    return new Response(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=86400',
      },
    })
  })())
})
