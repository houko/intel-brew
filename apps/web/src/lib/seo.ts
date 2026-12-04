// Canonical origin of the site. GitHub Pages serves it from the owner's custom domain; houko.github.io redirects here.
export const SITE_URL = 'https://blog.xiaomo.info/intel-brew/'

export const SITE_NAME = 'intel-brew'

const OG_IMAGE = `${SITE_URL}og.png`

type PageSeo = {
  title: string
  description: string
  // Path relative to SITE_URL, without a leading slash: '' for the home page.
  path: string
}

export function pageHead({ title, description, path }: PageSeo) {
  const url = `${SITE_URL}${path}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

export const siteMeta = [
  { name: 'robots', content: 'index, follow' },
  { property: 'og:type', content: 'website' },
  { property: 'og:site_name', content: SITE_NAME },
  { property: 'og:locale', content: 'en_US' },
  { property: 'og:image', content: OG_IMAGE },
  { property: 'og:image:type', content: 'image/png' },
  { property: 'og:image:width', content: '1200' },
  { property: 'og:image:height', content: '630' },
  { property: 'og:image:alt', content: 'intel-brew: install Homebrew on x86_64 macOS, Intel Macs and Hackintosh, in one line' },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:image', content: OG_IMAGE },
]
