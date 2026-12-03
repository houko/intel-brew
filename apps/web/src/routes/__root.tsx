import type { QueryClient } from '@tanstack/react-query'
import { HeadContent, Link, Scripts, createRootRouteWithContext } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { REPO_URL } from '#/lib/site'
import appCss from '../styles.css?url'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'intel-brew · Homebrew for Intel Macs' },
      { name: 'description', content: 'Install Homebrew on Intel (x86_64) Macs, which the official installer no longer allows.' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="site-header">
          <Link to="/" className="brand">
            intel-brew
          </Link>
          <nav>
            <Link to="/" activeOptions={{ exact: true }}>
              Install
            </Link>
            <Link to="/compatibility">Compatibility</Link>
            <a href={REPO_URL}>GitHub</a>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          Unofficial project, not affiliated with Homebrew. <a href={`${REPO_URL}/blob/main/LICENSE`}>BSD-2-Clause</a>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
