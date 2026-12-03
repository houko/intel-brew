import { useQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { latestBrewRelease, latestCiRun } from '#/lib/github'

function Chip({ dot, children }: { dot: string; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/2 px-3 py-1.5 [&_a]:no-underline [&_a:hover]:text-fg">
      <span className={`size-1.75 flex-none rounded-full ${dot}`} />
      {children}
    </li>
  )
}

export function LiveStatus() {
  const release = useQuery(latestBrewRelease)
  const ci = useQuery(latestCiRun)
  const passing = ci.data?.conclusion === 'success'

  return (
    <ul className="mt-6 flex flex-wrap justify-center gap-2.5 text-[0.825rem] text-muted">
      <Chip dot="bg-brew">
        {release.data ? <a href={release.data.html_url}>Homebrew {release.data.tag_name}</a> : <span>Homebrew latest</span>}
      </Chip>
      <Chip dot={ci.data ? (passing ? 'bg-ok shadow-[0_0_10px_var(--color-ok)]' : 'bg-bad') : 'bg-dim'}>
        {ci.data ? (
          <a href={ci.data.html_url}>{passing ? 'Install test passing' : 'Install test failing'}</a>
        ) : (
          <span>{ci.isPending ? 'Install test' : 'Install test: no runs yet'}</span>
        )}
      </Chip>
      <Chip dot="bg-chip">
        <span>Intel x86_64 · macOS 11+</span>
      </Chip>
    </ul>
  )
}
