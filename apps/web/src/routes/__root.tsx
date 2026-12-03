import type { QueryClient } from '@tanstack/react-query'
import { HeadContent, Link, Scripts, createRootRouteWithContext } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { Backdrop } from '#/components/Backdrop'
import { GitHubButton } from '#/components/GitHubButton'
import { Logo } from '#/components/Logo'
import { REPO_URL } from '#/lib/site'
import appCss from '../styles.css?url'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0b0c10' },
      { title: 'intel-brew · Homebrew for Intel Macs' },
      { name: 'description', content: 'Install Homebrew on Intel (x86_64) Macs, which the official installer no longer allows.' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
})

const container = 'mx-auto w-[min(68rem,calc(100%-3rem))] max-md:w-[calc(100%-2rem)]'

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Backdrop />
        <header className={`${container} flex items-center justify-between py-5`}>
          <Link to="/" className="inline-flex items-center gap-2.5 font-mono font-bold no-underline">
            <Logo />
            <span>intel-brew</span>
          </Link>
          <nav className="flex items-center gap-6 text-[0.925rem] max-md:gap-4">
            <Link to="/compatibility" className="text-muted no-underline transition-colors hover:text-fg data-[status=active]:text-fg">
              Compatibility
            </Link>
            <GitHubButton />
          </nav>
        </header>
        <main className={`${container} pb-24`}>{children}</main>
        <footer className={`${container} flex flex-wrap justify-between gap-4 border-t border-white/8 pt-7 pb-10 text-sm text-dim [&_a]:text-muted [&_a]:no-underline [&_a:hover]:text-fg`}>
          <span>Unofficial. Not affiliated with Homebrew.</span>
          <span>
            <a href={`${REPO_URL}/blob/main/LICENSE`}>BSD-2-Clause</a> · <a href={`${REPO_URL}/issues`}>Issues</a>
          </span>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
