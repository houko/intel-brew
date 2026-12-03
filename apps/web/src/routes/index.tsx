import { Link, createFileRoute } from '@tanstack/react-router'
import { CommandBlock } from '#/components/CommandBlock'
import { LiveStatus } from '#/components/LiveStatus'
import { INSTALL_COMMAND, REPO_URL, UNINSTALL_COMMAND } from '#/lib/site'

export const Route = createFileRoute('/')({ component: Home })

const steps = [
  {
    title: 'Prepare /usr/local',
    body: 'Creates the prefix directories Homebrew uses on Intel and makes them yours. Lists every directory and waits for your confirmation first.',
  },
  {
    title: 'Clone Homebrew/brew',
    body: 'Checks out the latest official release into /usr/local/Homebrew. Homebrew itself is not modified.',
  },
  {
    title: 'Hand over to brew',
    body: 'Links /usr/local/bin/brew and runs brew update. Upgrades come from upstream from then on.',
  },
]

function Home() {
  return (
    <main>
      <section className="hero">
        <h1>Homebrew on Intel Macs</h1>
        <p className="lead">
          The official installer now stops with <code>only supported on Apple Silicon</code>. Homebrew itself still runs on Intel as a{' '}
          <a href="https://docs.brew.sh/Support-Tiers">Tier 3</a> platform. This script installs it the way the official installer used to.
        </p>
        <CommandBlock command={INSTALL_COMMAND} label="Copy install command" />
        <LiveStatus />
      </section>

      <section>
        <h2>What it does</h2>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <p>
          Run <code>bash install.sh --dry-run</code> to see the exact commands first. <a href={`${REPO_URL}/blob/main/install.sh`}>Read the script</a>.
        </p>
      </section>

      <section>
        <h2>On Intel, expect</h2>
        <ul className="expect">
          <li>
            <strong>Formulae build from source.</strong> No bottles are published for Intel. Small formulae take minutes, <code>llvm</code> or{' '}
            <code>gcc</code> can take hours.
          </li>
          <li>
            <strong>Casks install normally</strong> when the app ships an Intel or universal build.
          </li>
          <li>
            <strong>Intel-only problems</strong> go to <a href="https://github.com/orgs/Homebrew/discussions">Homebrew Discussions</a>, script problems to{' '}
            <a href={`${REPO_URL}/issues`}>our issues</a>.
          </li>
          <li>
            <strong>Until about September 2027</strong>, when Homebrew plans to stop running on Intel. <Link to="/compatibility">Details</Link>
          </li>
        </ul>
      </section>

      <section>
        <h2>Uninstall</h2>
        <CommandBlock command={UNINSTALL_COMMAND} label="Copy uninstall command" />
      </section>
    </main>
  )
}
