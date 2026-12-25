import fs from 'node:fs'
import path from 'node:path'

const srcDir = path.resolve('src')
const siteConfigPath = path.join(srcDir, 'siteConfig.ts')

const isPlaceholderValue = (val) => {
  const v = val.trim()
  return (
    !v ||
    v === '[TO CONFIRM]' ||
    v.includes('placeholder.example') ||
    v.startsWith('[')
  )
}

console.log('\n[check-placeholders] Scanning src/siteConfig.ts and src/ for placeholders...')

const configSrc = fs.readFileSync(siteConfigPath, 'utf8')
const keys = ['EMAIL', 'WHATSAPP', 'LINKEDIN', 'INSTAGRAM', 'GITHUB', 'FORM_ENDPOINT', 'DOMAIN', 'CBC_DEMO_VIDEO_SRC']
const configWarnings = []

for (const key of keys) {
  const m = configSrc.match(new RegExp(`${key}:\\s*['"]([^'"]*)['"]`))
  const value = m ? m[1] : ''
  if (isPlaceholderValue(value)) {
    const note = key === 'GITHUB' || key === 'CBC_DEMO_VIDEO_SRC' || key === 'FORM_ENDPOINT'
      ? '(empty / optional or fallback active)'
      : '(placeholder)'
    configWarnings.push(`  - siteConfig.${key} = "${value}" ${note}`)
  }
}

const walk = (dir) => {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) results.push(...walk(full))
    else if (/\.(ts|tsx)$/.test(entry.name)) results.push(full)
  }
  return results
}

const markerHits = []
for (const file of walk(srcDir)) {
  const rel = path.relative(process.cwd(), file)
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)
  lines.forEach((line, idx) => {
    // Skip the helper comparison line in siteConfig.ts itself
    if (rel.endsWith('siteConfig.ts') && line.includes('trimmed ===')) return
    if (line.includes('[TO CONFIRM')) {
      markerHits.push(`  - ${rel}:${idx + 1}: ${line.trim()}`)
    }
  })
}

if (configWarnings.length) {
  console.warn('\nWARNING — siteConfig.ts placeholder / unset values:')
  configWarnings.forEach((w) => console.warn(w))
}

if (markerHits.length) {
  console.warn(`\nWARNING — ${markerHits.length} [TO CONFIRM] marker(s) found in src/:`)
  markerHits.forEach((h) => console.warn(h))
}

if (!configWarnings.length && !markerHits.length) {
  console.log('[check-placeholders] Clean: no placeholders found.')
} else {
  console.warn('\n[check-placeholders] Continuing build (warn-only).\n')
}
