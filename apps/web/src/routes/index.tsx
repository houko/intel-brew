import { Link, createFileRoute } from '@tanstack/react-router'
import { CommandBlock } from '#/components/CommandBlock'
import { LiveStatus } from '#/components/LiveStatus'
import { Terminal } from '#/components/Terminal'
import { INSTALL_COMMAND, REPO_URL, UNINSTALL_COMMAND } from '#/lib/site'

export const Route = createFileRoute('/')({ component: Home })

const steps = [
  { path: '/usr/local', title: 'Prepare the prefix', body: 'Creates the directories Homebrew uses on Intel, owned by you. Shows the list and asks first.' },
  { path: '/usr/local/Homebrew', title: 'Clone Homebrew', body: 'Checks out the latest official release. Not a fork, nothing patched.' },
  { path: '/usr/local/bin/brew', title: 'Hand over', body: 'Links brew and runs brew update. Every upgrade comes from upstream.' },
]

const facts = [
  { key: 'Source builds', body: 'No Intel bottles. Small formulae take minutes, llvm or gcc take hours.' },
  { key: 'Casks work', body: 'Apps with an Intel or universal build install as usual.' },
  { key: 'Tier 3', body: 'No official support. Intel-only problems go to Homebrew Discussions.' },
  { key: 'Until 2027', body: 'Homebrew plans to stop running on Intel around September 2027.' },
]

const card = 'rounded-2xl border border-white/8 bg-linear-to-b from-white/3.5 to-white/1 p-6'
const inlineCode = 'rounded-md border border-white/8 bg-surface-2 px-1.5 py-0.5 font-mono text-[0.875em]'
const sectionTitle = 'mb-8 text-[clamp(1.6rem,3vw,2.1rem)] leading-tight font-bold tracking-[-0.03em]'
const aside = 'mt-6 text-[0.925rem] text-muted [&_a]:text-brew [&_a]:no-underline [&_a:hover]:underline [&_a:hover]:underline-offset-3'

function Home() {
  return (
    <>
      <section className="pt-22 pb-12 text-center max-md:pt-14">
        <h1 className="mb-6 text-[clamp(2.6rem,7vw,5rem)] leading-[1.02] font-[750] tracking-[-0.045em]">
          Homebrew,
          <br />
          <span className="bg-linear-to-r from-brew from-10% via-[#ffd9a0] via-45% to-chip to-95% bg-clip-text text-transparent">back on your Intel Mac.</span>
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-[clamp(1.05rem,2vw,1.25rem)] text-muted">
          The official installer only accepts Apple Silicon. Homebrew itself still runs on Intel. One command puts it back.
        </p>
        <div className="mx-auto max-w-184">
          <CommandBlock command={INSTALL_COMMAND} label="Copy install command" />
        </div>
        <LiveStatus />
      </section>

      <section className="relative mx-auto mt-4 max-w-208">
        <div
          aria-hidden="true"
          className="absolute inset-x-[6%] top-[8%] -bottom-[6%] -z-10 bg-linear-to-r from-brew/35 to-chip/35 opacity-45 blur-[70px]"
        />
        <Terminal />
      </section>

      <section className="mt-28 max-md:mt-20">
        <h2 className={sectionTitle}>How it works</h2>
        <ol className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
          {steps.map((step, i) => (
            <li key={step.path} className={card}>
              <span className="font-mono text-[0.8rem] tracking-wide text-brew">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 mb-1.5 text-lg font-semibold tracking-tight">{step.title}</h3>
              <p className="text-[0.925rem] text-muted">{step.body}</p>
              <code className="mt-4.5 inline-block rounded-md bg-chip/10 px-2.5 py-1 font-mono text-[0.8rem] text-[#9bbcff]">{step.path}</code>
            </li>
          ))}
        </ol>
        <p className={aside}>
          Preview every command with <code className={inlineCode}>bash install.sh --dry-run</code>, or{' '}
          <a href={`${REPO_URL}/blob/main/install.sh`}>read the script</a>.
        </p>
      </section>

      <section className="mt-28 max-md:mt-20">
        <h2 className={sectionTitle}>What to expect</h2>
        <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
          {facts.map((fact) => (
            <div key={fact.key} className={card}>
              <strong className="mb-2 block text-[1.35rem] tracking-[-0.02em]">{fact.key}</strong>
              <p className="text-[0.925rem] text-muted">{fact.body}</p>
            </div>
          ))}
        </div>
        <p className={aside}>
          <Link to="/compatibility">macOS compatibility →</Link>
        </p>
      </section>

      <section className="mt-28 max-md:mt-20">
        <h2 className={sectionTitle}>Uninstall</h2>
        <CommandBlock command={UNINSTALL_COMMAND} label="Copy uninstall command" />
      </section>
    </>
  )
}
