import { useEffect } from 'react'
import { SITE_CONFIG, isPlaceholder } from '../siteConfig'

export interface PageMeta {
  title: string
  description: string
  path: string
}

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : path
    const useAbsolute = !isPlaceholder(SITE_CONFIG.DOMAIN)
    const cleanDomain = useAbsolute ? SITE_CONFIG.DOMAIN.replace(/\/+$/, '') : ''
    const canonical = useAbsolute ? `${cleanDomain}${cleanPath}` : cleanPath
    const ogImage = useAbsolute ? `${cleanDomain}${SITE_CONFIG.LOGO_SRC}` : SITE_CONFIG.LOGO_SRC

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)

    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', canonical)
  }, [title, description, path])
}
