import { useQuery } from '@tanstack/react-query'
import { latestBrewRelease } from '#/lib/github'

type Line = { kind: 'cmd' | 'err' | 'info' | 'ok' | 'out'; text: string }

function script(version: string): Line[] {
  return [
    { kind: 'cmd', text: '/bin/bash -c "$(curl -fsSL …/Homebrew/install/HEAD/install.sh)"' },
    { kind: 'err', text: 'Error: Homebrew on macOS is only supported on Apple Silicon processors!' },
    { kind: 'cmd', text: '/bin/bash -c "$(curl -fsSL …/houko/intel-brew/main/install.sh)"' },
    { kind: 'info', text: 'This script will install Homebrew to /usr/local (Intel x86_64)' },
    { kind: 'info', text: 'Creating directories' },
    { kind: 'info', text: 'Downloading Homebrew/brew' },
    { kind: 'info', text: 'Running brew update' },
    { kind: 'ok', text: 'Installation successful!' },
    { kind: 'cmd', text: 'brew --version' },
    { kind: 'out', text: `Homebrew ${version}` },
  ]
}

// Each line fades in after the previous one; the delays live in CSS custom properties so the prerendered HTML animates without JavaScript.
const delays = [0.3, 1.1, 2.2, 2.9, 3.3, 3.7, 4.4, 5.0, 5.8, 6.3]

export function Terminal() {
  const release = useQuery(latestBrewRelease)
  const lines = script(release.data?.tag_name ?? '7.0.19')

  return (
    <div className="terminal" role="img" aria-label="The official installer fails on an Intel Mac; intel-brew installs Homebrew successfully.">
      <div className="terminal-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <p>zsh — Intel Mac</p>
      </div>
      <pre aria-hidden="true">
        {lines.map((line, i) => (
          <div key={i} className={`line ${line.kind}`} style={{ ['--d' as string]: `${delays[i]}s` }}>
            {line.kind === 'cmd' && <span className="ps1">~ % </span>}
            {(line.kind === 'info' || line.kind === 'ok') && <span className="arrow">==&gt; </span>}
            {line.text}
          </div>
        ))}
        <div className="line" style={{ ['--d' as string]: '6.8s' }}>
          <span className="ps1">~ % </span>
          <span className="cursor" />
        </div>
      </pre>
    </div>
  )
}
