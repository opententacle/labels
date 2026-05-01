import { LOGO_CONTENT } from './logo-content.js'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type Level     = 'H' | 'A' | 'C' | 'G' | 'X'
export type MediaType = 'txt' | 'img' | 'vid' | 'aud' | 'code' | 'mix'
export type Style     = 'seal' | 'strip' | 'compound'
export type Pair      = [Level, MediaType]

export interface LevelInfo {
  name:      string
  color:     string
  idx:       number
  textColor: string
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

export const LEVELS: Record<Level, LevelInfo> = {
  H: { name: 'Human',         color: '#2ea44f', idx: 0, textColor: '#0d1117' },
  A: { name: 'Assisted',      color: '#e3b341', idx: 1, textColor: '#0d1117' },
  C: { name: 'Collaborative', color: '#d97706', idx: 2, textColor: '#ffffff' },
  G: { name: 'Generated',     color: '#cf4a4a', idx: 3, textColor: '#ffffff' },
  X: { name: 'Autonomous',    color: '#7c3aed', idx: 4, textColor: '#ffffff' },
}

export const TYPES: Record<MediaType, string> = {
  txt:  'Text',
  img:  'Image',
  vid:  'Video',
  aud:  'Audio',
  code: 'Code',
  mix:  'Mixed',
}

// ---------------------------------------------------------------------------
// Internal constants (geometry, colours, font)
// ---------------------------------------------------------------------------

const DARK      = '#161b22'
const DARKER    = '#0d1117'
const WHITE     = '#ffffff'
const LABEL_COL = '#c9d1d9'
const FONT      = 'DejaVu Sans,Verdana,Geneva,sans-serif'

const W        = 260
const LEFT_W   = 68
const TRACK_X1 = 84
const TRACK_W  = 160   // TRACK_X2(244) - TRACK_X1(84)

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function logoMark(cx: number, cy: number, size: number, opacity?: number): string {
  const x         = cx - size / 2
  const y         = cy - size / 2
  const scale     = size / 168
  const transform = `translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${scale.toFixed(6)}) translate(-34,-34)`
  const opAttr    = opacity !== undefined ? ` opacity="${opacity}"` : ''
  return `  <g transform="${transform}"${opAttr}>\n${LOGO_CONTENT}\n  </g>`
}

function trackGradient(): string {
  return `    <linearGradient id="track" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0%"   stop-color="#2ea44f"/>
      <stop offset="50%"  stop-color="#d97706"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>`
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** Compact 56×56 seal badge. */
export function makeSeal(level: Level, type: MediaType): string {
  const { name: levelName, color, textColor } = LEVELS[level]
  const typeName = TYPES[type]
  const [w, h, r] = [56, 56, 8]

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" role="img" aria-label="OTL: ${levelName} ${typeName}">
  <title>OTL: ${levelName} ${typeName}</title>
  <defs>
    <clipPath id="c"><rect width="${w}" height="${h}" rx="${r}"/></clipPath>
  </defs>
  <g clip-path="url(#c)">
    <rect width="${w}" height="${h}" fill="${color}"/>
${logoMark(28, 26, 48, 0.18)}
  </g>
  <text x="28" y="26" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="20" font-weight="700" fill="${textColor}">${level}</text>
  <text x="28" y="40" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="7" font-weight="600" fill="${textColor}">${levelName}</text>
  <text x="28" y="50" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="7" font-weight="500" fill="${textColor}" fill-opacity="0.70">${typeName}</text>
</svg>
`
}

/** Horizontal 260×40 strip badge. */
export function makeStrip(level: Level, type: MediaType): string {
  const { name: levelName, color, idx: levelIdx } = LEVELS[level]
  const typeName = TYPES[type]

  const h        = 40
  const r        = 8
  const trackCy  = 28
  const trackH   = 4
  const markerR  = 10
  const markerX  = TRACK_X1 + (levelIdx / 4) * TRACK_W
  const nameCx   = Math.floor((TRACK_X1 + W) / 2)
  const labelCx  = Math.floor(LEFT_W / 2)
  const labelCy  = Math.floor(h / 2)
  const logoSize = markerR * 1.7

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" role="img" aria-label="OTL: ${levelName} ${typeName}">
  <title>OTL: ${levelName} ${typeName}</title>
  <defs>
    <clipPath id="c"><rect width="${W}" height="${h}" rx="${r}"/></clipPath>
    <clipPath id="m"><circle cx="${markerX.toFixed(1)}" cy="${trackCy}" r="${markerR}"/></clipPath>
${trackGradient()}
  </defs>
  <g clip-path="url(#c)">
    <rect width="${W}" height="${h}" fill="${DARK}"/>
    <rect width="${LEFT_W}" height="${h}" fill="${DARKER}"/>
  </g>
  <text x="${labelCx}" y="${labelCy}" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="9" font-weight="600" fill="${LABEL_COL}">${typeName}</text>
  <text x="${nameCx}" y="12" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="10" font-weight="600" fill="${color}">${levelName}</text>
  <rect x="${TRACK_X1}" y="${trackCy - Math.floor(trackH / 2)}" width="${TRACK_W}" height="${trackH}"
        rx="2" fill="url(#track)" opacity=".4"/>
  <circle cx="${markerX.toFixed(1)}" cy="${trackCy}" r="${markerR}"
          fill="${DARKER}" stroke="${color}" stroke-width="1.5"/>
  <g clip-path="url(#m)">
${logoMark(markerX, trackCy, logoSize, 0.25)}
  </g>
  <text x="${markerX.toFixed(1)}" y="${trackCy}" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="7" font-weight="700" fill="${WHITE}">${level}</text>
</svg>
`
}

/** Compound strip for multi-row (mixed-media) labelling. */
export function makeCompoundStrip(pairs: Pair[]): string {
  const ROW_H    = 26
  const h        = pairs.length * ROW_H + 8
  const labelCx  = 34
  const markerR  = 9
  const logoSize = markerR * 1.7

  const clipDefs = pairs.map(([l], i) => {
    const cx = (TRACK_X1 + (LEVELS[l].idx / 4) * TRACK_W).toFixed(1)
    const cy = i * ROW_H + Math.floor(ROW_H / 2)
    return `    <clipPath id="m${i}"><circle cx="${cx}" cy="${cy}" r="${markerR}"/></clipPath>`
  }).join('\n')

  const rows = pairs.map(([levelCode, typeCode], i) => {
    const { name: levelName, color, idx: levelIdx } = LEVELS[levelCode]
    const typeName = TYPES[typeCode]
    const rowCy    = i * ROW_H + Math.floor(ROW_H / 2)
    const markerX  = TRACK_X1 + (levelIdx / 4) * TRACK_W

    return `  <text x="${labelCx}" y="${rowCy}" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="8" font-weight="600" fill="${LABEL_COL}">${typeName}</text>
  <rect x="${TRACK_X1}" y="${rowCy - 2}" width="${TRACK_W}" height="4"
        rx="2" fill="url(#track)" opacity=".35"/>
  <circle cx="${markerX.toFixed(1)}" cy="${rowCy}" r="${markerR}"
          fill="${DARKER}" stroke="${color}" stroke-width="1.5"/>
  <g clip-path="url(#m${i})">
${logoMark(markerX, rowCy, logoSize, 0.25)}
  </g>
  <text x="${markerX.toFixed(1)}" y="${rowCy}" text-anchor="middle" dominant-baseline="central"
        font-family="${FONT}" font-size="6" font-weight="700" fill="${WHITE}">${levelCode}</text>`
  }).join('\n')

  const aria = pairs.map(([l, t]) => `${LEVELS[l].name} ${TYPES[t]}`).join(' + ')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" role="img" aria-label="OTL: ${aria}">
  <title>OTL: ${aria}</title>
  <defs>
    <clipPath id="c"><rect width="${W}" height="${h}" rx="8"/></clipPath>
${clipDefs}
${trackGradient()}
  </defs>
  <g clip-path="url(#c)">
    <rect width="${W}" height="${h}" fill="${DARK}"/>
    <rect width="${LEFT_W}" height="${h}" fill="${DARKER}"/>
  </g>
${rows}
</svg>
`
}

/**
 * Parse an OTL label string into (level, type) pairs.
 *
 * Accepts with or without the "OTL:" prefix.
 * Single component → one pair; multiple "+" separated → multiple pairs.
 *
 * @example parseLabel("A-aud")         // [["A", "aud"]]
 * @example parseLabel("H-txt+G-img")   // [["H", "txt"], ["G", "img"]]
 */
export function parseLabel(label: string): Pair[] {
  let s = label.trim()
  if (s.toUpperCase().startsWith('OTL:')) s = s.slice(4)

  return s.split('+').map(part => {
    part = part.trim()
    const dash = part.indexOf('-')
    if (dash === -1)
      throw new Error(`Invalid component "${part}" — expected <level>-<type>`)
    const level = part.slice(0, dash).toUpperCase() as Level
    const type  = part.slice(dash + 1).toLowerCase() as MediaType
    if (!LEVELS[level])
      throw new Error(`Unknown level "${level}". Valid: ${Object.keys(LEVELS).join(', ')}`)
    if (!TYPES[type])
      throw new Error(`Unknown type "${type}". Valid: ${Object.keys(TYPES).join(', ')}`)
    return [level, type] as Pair
  })
}

/**
 * Render an OTL label string to an SVG string.
 *
 * @param label  e.g. "A-aud" or "H-txt+G-img"
 * @param style  "seal" | "strip" | "compound" — inferred from pair count if omitted
 *
 * @example renderLabel("A-aud")            // strip SVG
 * @example renderLabel("A-aud", "seal")    // seal SVG
 * @example renderLabel("H-txt+G-img")      // compound SVG
 */
export function renderLabel(label: string, style?: Style): string {
  const pairs = parseLabel(label)
  const s     = style ?? (pairs.length > 1 ? 'compound' : 'strip')

  if (s === 'compound') return makeCompoundStrip(pairs)
  if (pairs.length !== 1)
    throw new Error(`Style "${s}" requires exactly one component`)

  const [level, type] = pairs[0]
  if (s === 'seal') return makeSeal(level, type)
  return makeStrip(level, type)
}