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

function Home() {
  return (
    <main>
      <section className="hero">
        <h1>
          Homebrew,
          <br />
          <span className="gradient">back on your Intel Mac.</span>
        </h1>
        <p className="lead">The official installer only accepts Apple Silicon. Homebrew itself still runs on Intel. One command puts it back.</p>
        <CommandBlock command={INSTALL_COMMAND} label="Copy install command" />
        <LiveStatus />
      </section>

      <section className="stage">
        <Terminal />
      </section>

      <section className="block">
        <h2>How it works</h2>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.path}>
              <span className="step-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <code className="path">{step.path}</code>
            </li>
          ))}
        </ol>
        <p className="aside">
          Preview every command with <code>bash install.sh --dry-run</code>, or <a href={`${REPO_URL}/blob/main/install.sh`}>read the script</a>.
        </p>
      </section>

      <section className="block">
        <h2>What to expect</h2>
        <div className="facts">
          {facts.map((fact) => (
            <div key={fact.key}>
              <strong>{fact.key}</strong>
              <p>{fact.body}</p>
            </div>
          ))}
        </div>
        <p className="aside">
          <Link to="/compatibility">macOS compatibility →</Link>
        </p>
      </section>

      <section className="block uninstall">
        <h2>Uninstall</h2>
        <CommandBlock command={UNINSTALL_COMMAND} label="Copy uninstall command" />
      </section>
    </main>
  )
}
