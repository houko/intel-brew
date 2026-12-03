import type { QueryClient } from '@tanstack/react-query'
import { HeadContent, Link, Scripts, createRootRouteWithContext } from '@tanstack/react-router'
import type { ReactNode } from 'react'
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

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="backdrop" aria-hidden="true" />
        <header className="site-header">
          <Link to="/" className="brand">
            <Logo />
            <span>intel-brew</span>
          </Link>
          <nav>
            <Link to="/compatibility">Compatibility</Link>
            <GitHubButton />
          </nav>
        </header>
        {children}
        <footer className="site-footer">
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
