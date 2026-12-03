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

const lineColor: Record<Line['kind'], string> = {
  cmd: 'text-fg [&:not(:first-child)]:mt-3.5',
  err: 'text-bad',
  info: 'text-fg',
  ok: 'font-bold text-ok',
  out: 'text-brew',
}

const lineBase =
  'animate-reveal whitespace-pre [animation-delay:var(--d)] motion-reduce:animate-none max-md:-indent-[2.2em] max-md:pl-[2.2em] max-md:whitespace-pre-wrap max-md:[overflow-wrap:anywhere]'

export function Terminal() {
  const release = useQuery(latestBrewRelease)
  const lines = script(release.data?.tag_name ?? '7.0.19')

  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/14 bg-[#0d0e13]/92 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]"
      role="img"
      aria-label="The official installer fails on an Intel Mac; intel-brew installs Homebrew successfully."
    >
      <div className="flex items-center gap-1.75 border-b border-white/8 bg-white/2 px-4 py-3" aria-hidden="true">
        <span className="size-2.75 rounded-full bg-[#ff5f57]" />
        <span className="size-2.75 rounded-full bg-[#febc2e]" />
        <span className="size-2.75 rounded-full bg-[#28c840]" />
        <p className="-ml-10 flex-1 text-center text-xs text-dim">zsh — Intel Mac</p>
      </div>
      <pre className="m-0 overflow-x-auto px-5.5 pt-5 pb-6 font-mono text-[0.85rem] leading-[1.75] md:min-h-78 max-md:p-4 max-md:text-[0.72rem]" aria-hidden="true">
        {lines.map((line, i) => (
          <div key={i} className={`${lineBase} ${lineColor[line.kind]}`} style={{ ['--d' as string]: `${delays[i]}s` }}>
            {line.kind === 'cmd' && <span className="text-brew">~ % </span>}
            {(line.kind === 'info' || line.kind === 'ok') && <span className="font-bold text-chip">==&gt; </span>}
            {line.text}
          </div>
        ))}
        <div className={lineBase} style={{ ['--d' as string]: '6.8s' }}>
          <span className="text-brew">~ % </span>
          <span className="inline-block h-[1.1em] w-[0.55em] animate-blink bg-fg align-text-bottom motion-reduce:animate-none" />
        </div>
      </pre>
    </div>
  )
}
