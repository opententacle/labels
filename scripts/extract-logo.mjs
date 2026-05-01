#!/usr/bin/env node
/**
 * Reads badges/svg/logo.svg, extracts the Inkscape layer content,
 * strips editor-specific attributes, and writes src/lib/logo-content.ts.
 *
 * Run manually after updating the logo SVG, or automatically via `npm run build`.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src  = join(root, 'badges', 'svg', 'logo.svg')
const out  = join(root, 'src', 'lib', 'logo-content.ts')

const raw = readFileSync(src, 'utf-8')

// Extract inner content of each Inkscape layer group
const layers = [...raw.matchAll(/<g\s[^>]*inkscape:groupmode="layer"[^>]*>(.*?)<\/g>/gs)]
  .map(m => m[1].trim())
  .filter(Boolean)

if (layers.length === 0) {
  console.error('No Inkscape layers found in', src)
  process.exit(1)
}

let content = layers.join('\n')
  .replace(/\s+inkscape:[a-z-]+="[^"]*"/g, '')
  .replace(/\s+sodipodi:[a-z-]+="[^"]*"/g, '')
  .replace(/\s+id="[^"]*"/g, '')

mkdirSync(dirname(out), { recursive: true })

writeFileSync(out, `\
// AUTO-GENERATED — do not edit by hand.
// Re-run \`npm run extract-logo\` after changing badges/svg/logo.svg.
export const LOGO_CONTENT = \`${content.replace(/`/g, '\\`').replace(/\$\{/g, '\\${')}\`
`)

console.log('Wrote', out)
