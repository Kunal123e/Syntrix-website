import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve('dist')
const assetsDir = path.join(distDir, 'assets')
const siteConfigSrc = fs.readFileSync(path.resolve('src/siteConfig.ts'), 'utf8')
const domainMatch = siteConfigSrc.match(/DOMAIN:\s*['"]([^'"]*)['"]/)
const rawDomain = (domainMatch ? domainMatch[1] : '').trim()
const isPlaceholderDomain =
  !rawDomain ||
  rawDomain.includes('placeholder.example') ||
  rawDomain.includes('[TO CONFIRM]') ||
  rawDomain.startsWith('[')

const domain = isPlaceholderDomain ? '' : rawDomain.replace(/\/+$/, '')

if (isPlaceholderDomain) {
  console.warn(
    '\n======================================================================\n' +
    'WARNING: DOMAIN in src/siteConfig.ts is still a placeholder!\n' +
    `Found: "${rawDomain}"\n` +
    'Emitting relative URLs in canonical tags, OG tags, sitemap.xml, and robots.txt.\n' +
    'Set a real https:// domain in src/siteConfig.ts before production launch.\n' +
    '======================================================================\n'
  )
}

// Discover the two most critical Latin woff2 font files for preloading
const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : []
const spaceGroteskBold = assetFiles.find((f) => /^space-grotesk-latin-700-normal-.*\.woff2$/.test(f))
const interRegular = assetFiles.find((f) => /^inter-latin-400-normal-.*\.woff2$/.test(f))

const fontPreloads = [spaceGroteskBold, interRegular]
  .filter(Boolean)
  .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}" />`)

const heroLogoPreload =
  '<link rel="preload" as="image" type="image/webp" imagesrcset="/logo-640.webp 640w, /logo-941.webp 941w" imagesizes="(min-width: 1024px) 271px, (min-width: 768px) 262px, 65vw" fetchpriority="high" />'

const ROUTE_CHUNK_PRELOADS = {
  '/b2c': [/^B2CPage-.*\.js$/, /^StepFlow-.*\.js$/, /^DataTable-.*\.js$/, /^DemoShell-.*\.js$/],
  '/b2b-pii-engine': [/^B2BPiiPage-.*\.js$/, /^GateRing-.*\.js$/, /^DataTable-.*\.js$/, /^FAQAccordion-.*\.js$/],
  '/cbc-report-automation': [/^CbcPage-.*\.js$/, /^StepFlow-.*\.js$/, /^DataTable-.*\.js$/, /^DemoShell-.*\.js$/, /^FAQAccordion-.*\.js$/, /^ContactForm-.*\.js$/],
  '/xray-assist': [/^XrayPage-.*\.js$/, /^StepFlow-.*\.js$/, /^DemoShell-.*\.js$/, /^FAQAccordion-.*\.js$/],
}

const pages = [
  {
    route: '/',
    title: 'Syntrix — Real-world data, made AI-lab-ready.',
    description:
      'Syntrix collects, secures and verifies documents, medical reports and X-rays so AI teams can use them safely. Early-stage ecosystem built with privacy and human review.',
  },
  {
    route: '/b2c',
    title: 'Syntrix B2C — Contribute to the Future of AI',
    description:
      'Individual contributors participate through documents, surveys and guided image tasks with quality checks and clear consent. Early-stage interactive preview with sample data.',
  },
  {
    route: '/b2b-pii-engine',
    title: 'B2B PII Engine — Local-first redaction design | Syntrix',
    description:
      'Prototype scrubbing pipeline design for medical claim documents built around a cloud gate, local OCR, leak checks, and JSONL output. Concept and architecture stage; tested in English only.',
  },
  {
    route: '/cbc-report-automation',
    title: 'CBC Report Automation for Labs | PDF to Excel Templates | Syntrix Hub',
    description:
      'Prototype in development aimed at extracting CBC report PDFs into Excel templates with human review. Needs further testing and validation.',
  },
  {
    route: '/xray-assist',
    title: 'Syntrix X-ray Assist — Planned imaging workflow concept',
    description:
      'Planned concept to organize X-rays, prepare draft reports from fixed templates, and keep a radiologist in charge. Development and validation pending.',
  },
]

const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')

const replaceMeta = (html, pattern, replacement) =>
  pattern.test(html) ? html.replace(pattern, replacement) : html

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

for (const page of pages) {
  const routePath = page.route === '/' ? '/' : page.route
  const canonical = domain ? `${domain}${routePath}` : routePath
  const ogImage = domain ? `${domain}/logo-941.webp` : '/logo-941.webp'
  const orgUrl = domain || '/'
  const routePatterns = ROUTE_CHUNK_PRELOADS[page.route] || []
  const routeModulePreloads = routePatterns
    .map((re) => assetFiles.find((f) => re.test(f)))
    .filter(Boolean)
    .map((f) => `<link rel="modulepreload" crossorigin href="/assets/${f}" />`)

  const preloadTags = [
    ...fontPreloads,
    ...(page.route === '/' ? [heroLogoPreload] : []),
    ...routeModulePreloads,
  ].join('\n    ')

  let html = baseHtml
  html = replaceMeta(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
  html = replaceMeta(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${esc(page.description)}" />`
  )
  html = replaceMeta(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${esc(page.title)}" />`
  )
  html = replaceMeta(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${esc(page.description)}" />`
  )
  html = replaceMeta(
    html,
    /<!-- SEO_OG_URL -->|<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${esc(canonical)}" />`
  )
  html = replaceMeta(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${esc(ogImage)}" />`
  )
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${esc(page.title)}" />`
  )
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${esc(page.description)}" />`
  )
  html = replaceMeta(
    html,
    /<!-- SEO_CANONICAL -->|<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${esc(canonical)}" />`
  )
  html = replaceMeta(html, /<!-- SEO_PRELOADS -->/, preloadTags)
  html = replaceMeta(html, /"url":\s*"[^"]*"/, `"url": "${esc(orgUrl)}"`)

  if (page.route === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8')
  } else {
    const outDir = path.join(distDir, page.route.replace(/^\/+/, ''))
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8')
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => {
    const routePath = p.route === '/' ? '/' : p.route
    const loc = domain ? `${domain}${routePath}` : routePath
    return `  <url>\n    <loc>${esc(loc)}</loc>\n  </url>`
  })
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8')

const sitemapRef = domain ? `${domain}/sitemap.xml` : '/sitemap.xml'
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapRef}\n`
fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf8')

console.log(
  `Generated SEO HTML + ${fontPreloads.length} font preloads + hero logo preload for ${pages.length} routes (${domain || 'relative URLs'})`
)
