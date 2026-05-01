// Shared SVG generation module — used by sw.js and 404.html

export const LEVELS = {
  H: { name: 'Human',         desc: 'No AI tools used in creation.',                                                      color: '#2ea44f', idx: 0, textColor: '#0d1117' },
  A: { name: 'Assisted',      desc: 'AI used for mechanical tasks — spell-check, upscaling, autocomplete.',               color: '#e3b341', idx: 1, textColor: '#0d1117' },
  C: { name: 'Collaborative', desc: 'AI contributed substantially; human directed, reviewed, and edited the final work.', color: '#d97706', idx: 2, textColor: '#ffffff' },
  G: { name: 'Generated',     desc: 'AI produced the core output; human curated or lightly edited.',                      color: '#cf4a4a', idx: 3, textColor: '#ffffff' },
  X: { name: 'Autonomous',    desc: 'Fully AI-generated with minimal human review.',                                      color: '#7c3aed', idx: 4, textColor: '#ffffff' },
}
export const TYPES = { txt: 'Text', img: 'Image', vid: 'Video', aud: 'Audio', code: 'Code', mix: 'Mixed' }

const W = 260, LEFT_W = 68, TRACK_X1 = 84, TRACK_W = 160
const DARK = '#161b22', DARKER = '#0d1117', WHITE = '#ffffff', LABEL_COL = '#c9d1d9'
const FONT = 'DejaVu Sans,Verdana,Geneva,sans-serif'

let LOGO_CONTENT = ''

export function setLogoContent(c) { LOGO_CONTENT = c }

export function extractLogoContent(text) {
  const layers = [...text.matchAll(/<g\s[^>]*inkscape:groupmode="layer"[^>]*>(.*?)<\/g>/gs)]
    .map(m => m[1].trim()).filter(Boolean)
  return layers.join('\n')
    .replace(/\s+inkscape:[a-z-]+="[^"]*"/g, '')
    .replace(/\s+sodipodi:[a-z-]+="[^"]*"/g, '')
    .replace(/\s+id="[^"]*"/g, '')
}

function logoMark(cx, cy, size, opacity) {
  if (!LOGO_CONTENT) return ''
  const x = cx - size / 2, y = cy - size / 2, scale = size / 168
  return `  <g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${scale.toFixed(6)}) translate(-34,-34)" opacity="${opacity}">\n${LOGO_CONTENT}\n  </g>`
}

function trackGradient() {
  return `    <linearGradient id="track" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0%"   stop-color="#2ea44f"/>
      <stop offset="50%"  stop-color="#d97706"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>`
}

export function makeSeal(level, type) {
  const { name: ln, color, textColor: tc } = LEVELS[level]
  const tn = TYPES[type]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" role="img" aria-label="OTL: ${ln} ${tn}">
  <title>OTL: ${ln} ${tn}</title>
  <defs><clipPath id="c"><rect width="56" height="56" rx="8"/></clipPath></defs>
  <g clip-path="url(#c)">
    <rect width="56" height="56" fill="${color}"/>
${logoMark(28, 26, 48, 0.18)}
  </g>
  <text x="28" y="26" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="20" font-weight="700" fill="${tc}">${level}</text>
  <text x="28" y="40" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="7" font-weight="600" fill="${tc}">${ln}</text>
  <text x="28" y="50" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="7" font-weight="500" fill="${tc}" fill-opacity="0.70">${tn}</text>
</svg>`
}

export function makeStrip(level, type) {
  const { name: ln, color, idx: li } = LEVELS[level]
  const tn = TYPES[type]
  const mx = TRACK_X1 + (li / 4) * TRACK_W
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="40" role="img" aria-label="OTL: ${ln} ${tn}">
  <title>OTL: ${ln} ${tn}</title>
  <defs>
    <clipPath id="c"><rect width="${W}" height="40" rx="8"/></clipPath>
    <clipPath id="m"><circle cx="${mx.toFixed(1)}" cy="28" r="10"/></clipPath>
${trackGradient()}
  </defs>
  <g clip-path="url(#c)">
    <rect width="${W}" height="40" fill="${DARK}"/>
    <rect width="${LEFT_W}" height="40" fill="${DARKER}"/>
  </g>
  <text x="34" y="20" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="9" font-weight="600" fill="${LABEL_COL}">${tn}</text>
  <text x="172" y="12" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="10" font-weight="600" fill="${color}">${ln}</text>
  <rect x="${TRACK_X1}" y="26" width="${TRACK_W}" height="4" rx="2" fill="url(#track)" opacity=".4"/>
  <circle cx="${mx.toFixed(1)}" cy="28" r="10" fill="${DARKER}" stroke="${color}" stroke-width="1.5"/>
  <g clip-path="url(#m)">
${logoMark(mx, 28, 17, 0.25)}
  </g>
  <text x="${mx.toFixed(1)}" y="28" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="7" font-weight="700" fill="${WHITE}">${level}</text>
</svg>`
}

export function makeCompound(rows) {
  const ROW_H = 26, h = rows.length * ROW_H + 8
  const mr = 9, ls = mr * 1.7
  const clips = rows.map(({ level }, i) => {
    const cx = (TRACK_X1 + (LEVELS[level].idx / 4) * TRACK_W).toFixed(1)
    const cy = i * ROW_H + 13
    return `    <clipPath id="m${i}"><circle cx="${cx}" cy="${cy}" r="${mr}"/></clipPath>`
  }).join('\n')
  const rowsSvg = rows.map(({ level, type }, i) => {
    const { name: ln, color, idx: li } = LEVELS[level]
    const tn = TYPES[type], cy = i * ROW_H + 13
    const mx = TRACK_X1 + (li / 4) * TRACK_W
    return `  <text x="34" y="${cy}" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="8" font-weight="600" fill="${LABEL_COL}">${tn}</text>
  <rect x="${TRACK_X1}" y="${cy - 2}" width="${TRACK_W}" height="4" rx="2" fill="url(#track)" opacity=".35"/>
  <circle cx="${mx.toFixed(1)}" cy="${cy}" r="${mr}" fill="${DARKER}" stroke="${color}" stroke-width="1.5"/>
  <g clip-path="url(#m${i})">
${logoMark(mx, cy, ls, 0.25)}
  </g>
  <text x="${mx.toFixed(1)}" y="${cy}" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="6" font-weight="700" fill="${WHITE}">${level}</text>`
  }).join('\n')
  const aria = rows.map(r => `${LEVELS[r.level].name} ${TYPES[r.type]}`).join(' + ')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" role="img" aria-label="OTL: ${aria}">
  <title>OTL: ${aria}</title>
  <defs>
    <clipPath id="c"><rect width="${W}" height="${h}" rx="8"/></clipPath>
${clips}
${trackGradient()}
  </defs>
  <g clip-path="url(#c)">
    <rect width="${W}" height="${h}" fill="${DARK}"/>
    <rect width="${LEFT_W}" height="${h}" fill="${DARKER}"/>
  </g>
${rowsSvg}
</svg>`
}

export function parseLabelString(str) {
  const body = str.trim().match(/^OTL:(.+)$/i)?.[1]
  if (!body) return { error: 'Must start with OTL:' }
  const parts = body.split('+')
  if (parts.length > 6) return { error: 'Maximum 6 rows' }
  const pairs = []
  for (const part of parts) {
    const m = part.match(/^([HACGX])-([a-z]+)$/i)
    if (!m) return { error: `Invalid pair: "${part}"` }
    const level = m[1].toUpperCase(), type = m[2].toLowerCase()
    if (!LEVELS[level]) return { error: `Unknown level: "${level}"` }
    if (!TYPES[type])   return { error: `Unknown type: "${type}"` }
    pairs.push({ level, type })
  }
  return { pairs }
}

// style: 'badge' | 'seal' | 'strip' | 'compound'
// label: with or without OTL: prefix
export function makeBadge(style, label) {
  const normalized = /^otl:/i.test(label) ? label : 'OTL:' + label
  const result = parseLabelString(normalized)
  if (result.error) return errorSVG(result.error)
  const { pairs } = result
  if (style === 'badge' || style === 'seal') return makeSeal(pairs[0].level, pairs[0].type)
  if (style === 'strip') return makeStrip(pairs[0].level, pairs[0].type)
  return makeCompound(pairs)
}

function errorSVG(msg) {
  const safe = msg.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="40">
  <rect width="260" height="40" rx="8" fill="#cf4a4a"/>
  <text x="130" y="20" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="9" fill="white">${safe}</text>
</svg>`
}
