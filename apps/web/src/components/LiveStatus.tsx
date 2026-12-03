import { useQuery } from '@tanstack/react-query'
import { latestBrewRelease, latestCiRun } from '#/lib/github'

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium' })

export function LiveStatus() {
  const release = useQuery(latestBrewRelease)
  const ci = useQuery(latestCiRun)

  return (
    <dl className="status">
      <div>
        <dt>Installs Homebrew</dt>
        <dd>
          {release.data ? (
            <a href={release.data.html_url}>{release.data.tag_name}</a>
          ) : (
            <span className="muted">{release.isError ? 'latest release' : '…'}</span>
          )}
        </dd>
      </div>
      <div>
        <dt>Install test on macOS 15 Intel</dt>
        <dd>
          {ci.data ? (
            <a href={ci.data.html_url} className={ci.data.conclusion === 'success' ? 'ok' : 'fail'}>
              {ci.data.conclusion === 'success' ? 'Passing' : 'Failing'} · {dateFormat.format(new Date(ci.data.updated_at))}
            </a>
          ) : (
            <span className="muted">{ci.isPending ? '…' : ci.isError ? 'unavailable' : 'no runs yet'}</span>
          )}
        </dd>
      </div>
    </dl>
  )
}
