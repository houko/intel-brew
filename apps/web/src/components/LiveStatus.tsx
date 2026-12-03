import { useQuery } from '@tanstack/react-query'
import { latestBrewRelease, latestCiRun } from '#/lib/github'

export function LiveStatus() {
  const release = useQuery(latestBrewRelease)
  const ci = useQuery(latestCiRun)
  const passing = ci.data?.conclusion === 'success'

  return (
    <ul className="chips">
      <li>
        <span className="dot amber" />
        {release.data ? (
          <a href={release.data.html_url}>Homebrew {release.data.tag_name}</a>
        ) : (
          <span>Homebrew latest</span>
        )}
      </li>
      <li>
        <span className={`dot ${ci.data ? (passing ? 'green' : 'red') : 'grey'}`} />
        {ci.data ? (
          <a href={ci.data.html_url}>{passing ? 'Install test passing' : 'Install test failing'}</a>
        ) : (
          <span>{ci.isPending ? 'Install test' : 'Install test: no runs yet'}</span>
        )}
      </li>
      <li>
        <span className="dot blue" />
        <span>Intel x86_64 · macOS 11+</span>
      </li>
    </ul>
  )
}
