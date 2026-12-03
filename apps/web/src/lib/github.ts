import { queryOptions } from '@tanstack/react-query'
import { REPO } from './site'

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  return res.json() as Promise<T>
}

type Release = { tag_name: string; html_url: string; published_at: string }

type WorkflowRuns = {
  workflow_runs: Array<{ conclusion: string | null; html_url: string; updated_at: string }>
}

export const latestBrewRelease = queryOptions({
  queryKey: ['github', 'Homebrew/brew', 'latest-release'],
  queryFn: () => getJson<Release>('/repos/Homebrew/brew/releases/latest'),
})

export const latestCiRun = queryOptions({
  queryKey: ['github', REPO, 'ci', 'main'],
  queryFn: async () => {
    const data = await getJson<WorkflowRuns>(`/repos/${REPO}/actions/workflows/ci.yml/runs?branch=main&status=completed&per_page=1`)
    return data.workflow_runs[0] ?? null
  },
})

export const repoInfo = queryOptions({
  queryKey: ['github', REPO],
  queryFn: () => getJson<{ stargazers_count: number }>(`/repos/${REPO}`),
})
