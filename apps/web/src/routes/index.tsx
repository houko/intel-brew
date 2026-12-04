import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { AsciiMug } from '../components/AsciiMug'
import { SiteFooter, SiteHeader } from '../components/SiteChrome'
import { highlight } from '../lib/highlight'
import { SITE_NAME, SITE_URL, pageHead } from '../lib/seo'

const DESCRIPTION =
  'The official Homebrew installer only supports Apple Silicon. intel-brew installs vanilla Homebrew on x86_64 macOS, Intel Macs and Hackintosh alike, in one line.'

export const Route = createFileRoute('/')({
  head: () => ({
    ...pageHead({ title: 'intel-brew · Install Homebrew on x86_64 macOS: Intel Macs and Hackintosh', description: DESCRIPTION, path: '' }),
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: SITE_NAME,
          description: DESCRIPTION,
          url: SITE_URL,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS 11 or later (x86_64)',
          license: 'https://opensource.org/license/bsd-2-clause',
          codeRepository: 'https://github.com/houko/intel-brew',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }),
      },
    ],
  }),
  component: Home,
})

const INSTALL =
  '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/houko/intel-brew/main/install.sh)"'

const SCENES = [
  {
    tab: 'official',
    cmd: '/bin/bash -c "$(curl -fsSL …/Homebrew/install/HEAD/install.sh)"',
    out: `Error: Homebrew on macOS is only supported on Apple Silicon processors!
  On x86_64, Intel Mac or Hackintosh, this is where it ends.`,
  },
  {
    tab: 'intel-brew',
    cmd: '/bin/bash -c "$(curl -fsSL …/intel-brew/main/install.sh)"',
    out: `==> This script will install Homebrew to /usr/local (x86_64):
  /usr/local/bin/brew  /usr/local/Homebrew  …
Press RETURN to continue or any other key to abort:
==> Creating directories
==> Downloading Homebrew/brew
==> Running brew update
==> Installation successful!`,
  },
  {
    tab: '--dry-run',
    cmd: 'bash install.sh --dry-run',
    out: `==> Creating directories
  /usr/bin/sudo /bin/mkdir -p /usr/local/bin /usr/local/Homebrew …
==> Setting ownership and permissions
  /usr/bin/sudo /usr/sbin/chown $USER:admin /usr/local/bin …
==> Downloading Homebrew/brew
  /usr/bin/git config remote.origin.url https://github.com/Homebrew/brew
==> Dry run finished; nothing was changed.`,
  },
  {
    tab: 'brew install',
    cmd: 'brew install wget',
    out: `Warning: You are using macOS on Intel x86_64.
Homebrew no longer builds bottles for this configuration.
==> ./configure --prefix=/usr/local/Cellar/wget/1.25.0_2
==> make install
🍺  /usr/local/Cellar/wget/1.25.0_2
  Small formulae take minutes. llvm or gcc can take hours.`,
  },
]

const FEATURES = [
  {
    n: '01',
    art: `.------.\n| brew | ==> /usr/local\n'------'`,
    title: 'Vanilla Homebrew, untouched',
    desc: 'The script only installs. It never modifies Homebrew, so every update comes straight from upstream.',
  },
  {
    n: '02',
    art: `  /usr/local/Homebrew\n  /usr/local/bin/brew\nPress RETURN _`,
    title: 'See it before it runs',
    desc: 'It lists every directory it will create or change and asks first. Add --dry-run to print the commands without running them.',
  },
  {
    n: '03',
    art: `github ---x--x--> slow\nmirror =========> ok`,
    title: 'Slow network? Use a mirror',
    desc: 'Set HOMEBREW_BREW_GIT_REMOTE to clone from a mirror. NONINTERACTIVE=1 skips the prompt for scripted installs.',
  },
]

const FAQS = [
  { q: 'Why do installs take so long?', a: 'There are no official bottles for x86_64, so formulae build from source. Small ones take minutes; llvm or gcc can take hours. Casks with an Intel or universal build install normally.' },
  { q: 'Does it work on a Hackintosh?', a: 'Yes, with an Intel or AMD CPU. The script only checks that macOS runs on x86_64, so a Hackintosh installs exactly like an Intel Mac.' },
  { q: 'What do I need?', a: 'macOS 11 or later, the Xcode Command Line Tools (the script opens their installer if they are missing), and an administrator account.' },
  { q: 'Is this affiliated with Homebrew?', a: 'No. It is an unofficial project and does not modify Homebrew. Take x86_64-specific problems to Homebrew Discussions, and problems with the script to this repository\'s issues.' },
  { q: 'How do I uninstall it?', a: 'Use the official Homebrew uninstall script. It works on x86_64 too.' },
  { q: 'What happens when Homebrew drops x86_64?', a: 'Homebrew plans to drop x86_64 around September 2027. After that this script cannot help, but MacPorts still supports x86_64.' },
]

function CopyCommand() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="mt-9 flex w-full max-w-[760px] items-center gap-2 rounded-xl border border-white/12 bg-[#151412] py-2 pl-[18px] pr-2">
      <span aria-hidden className="font-mono text-sm text-[var(--accent)]">$</span>
      <code
        aria-label="Install command"
        className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap px-1 py-2.5 text-left font-mono text-sm [mask-image:linear-gradient(90deg,#000_88%,transparent)] [scrollbar-width:none]"
      >
        {highlight(INSTALL)}
      </code>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(INSTALL).catch(() => {})
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        }}
        className="min-h-11 min-w-[92px] shrink-0 rounded-lg px-4 text-sm font-semibold text-[#0C0B0A] transition-colors"
        style={{ background: copied ? 'var(--accent)' : '#F2EFE9' }}
      >
        {copied ? 'Copied ✓' : 'Copy'}
      </button>
    </div>
  )
}

const panelText = 'col-start-1 row-start-1 m-0 font-[inherit] whitespace-pre-wrap [overflow-wrap:anywhere]'

function DemoTerminal() {
  const [scene, setScene] = useState(1)
  const [chars, setChars] = useState(0)
  const [hold, setHold] = useState(0)
  const out = SCENES[scene].out
  const done = chars >= out.length

  useEffect(() => {
    const id = setInterval(() => {
      if (chars < out.length) setChars((c) => Math.min(out.length, c + 3))
      else if (hold < 100) setHold((h) => h + 1)
      else {
        setScene((s) => (s + 1) % SCENES.length)
        setChars(0)
        setHold(0)
      }
    }, 24)
    return () => clearInterval(id)
  }, [chars, hold, out.length])

  const pick = (i: number) => { setScene(i); setChars(0); setHold(0) }

  return (
    <>
    <div className="mb-5 flex flex-col items-center gap-3.5 text-center">
      <span className="font-mono text-[13px] text-[#6E6A64]"><span className="text-[var(--accent)]">//</span> demo</span>
      <h2 className="text-[clamp(30px,5vw,40px)] font-bold leading-[1.2] tracking-[-0.03em]">
        One Hackintosh. <span className="text-[#8E8A83]">Two installers.</span>
      </h2>
      <div className="mt-1.5 flex flex-wrap justify-center gap-2.5 font-mono text-[13px]">
        <button
          type="button"
          onClick={() => pick(0)}
          className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 text-[#CFCAC2] ${scene === 0 ? 'border-[#F2685A]/55 bg-[#F2685A]/[0.08]' : 'border-white/10'}`}
        >
          official install.sh <span className="text-[#F2685A]">✗ refuses</span>
        </button>
        <button
          type="button"
          onClick={() => pick(1)}
          className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 text-[#CFCAC2] ${scene === 1 ? 'border-[#7FD18B]/55 bg-[#7FD18B]/[0.08]' : 'border-white/10'}`}
        >
          intel-brew <span className="text-[#7FD18B]">✓ installs Homebrew</span>
        </button>
      </div>
    </div>
    <div className="rounded-2xl bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04)_40%,rgba(255,255,255,0.06))] p-px shadow-[0_40px_100px_rgba(0,0,0,0.55)]">
      <div className="overflow-hidden rounded-[15px] bg-[#121110]">
        {/* title bar */}
        <div className="relative flex h-10 items-center bg-[#191816] px-3.5">
          <div className="flex gap-2">
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
              <span key={c} className="size-3 rounded-full shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]" style={{ background: c }} />
            ))}
          </div>
          <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs text-[#8E8A83] max-sm:hidden">hackintosh — zsh — 120×32</span>
          <button
            type="button"
            onClick={() => pick(scene)}
            aria-label="Replay this demo"
            className="ml-auto inline-flex min-h-[30px] min-w-11 items-center justify-center gap-1.5 rounded-md px-2.5 font-mono text-xs text-[#8E8A83] hover:text-[#F2EFE9]"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            replay
          </button>
        </div>

        {/* tabs */}
        <div role="tablist" aria-label="Demo" className="grid grid-cols-4 border-b border-white/[0.06] bg-[#191816] max-sm:grid-cols-2">
          {SCENES.map((s, i) => {
            const on = i === scene
            const pct = on ? Math.round((70 * Math.min(chars, s.out.length)) / s.out.length + (30 * hold) / 100) : 0
            return (
              <button
                key={s.tab}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => pick(i)}
                className={`relative flex min-h-10 items-center justify-center gap-2 overflow-hidden whitespace-nowrap border-l border-white/5 px-2.5 font-mono text-[12.5px] max-sm:nth-[n+3]:border-t ${on ? 'bg-[#121110] text-[#F2EFE9]' : 'text-[#8E8A83]'}`}
              >
                <span className="absolute inset-x-0 top-0 h-0.5" style={{ background: on ? 'var(--accent)' : 'transparent' }} />
                <span className="size-[7px] shrink-0 rounded-full" style={{ background: i === 0 ? '#F2685A' : '#7FD18B' }} />
                {s.tab}
                <span className="absolute bottom-0 left-0 h-px bg-[var(--accent)] opacity-60" style={{ width: `${pct}%` }} />
              </button>
            )
          })}
        </div>

        {/* Every scene is rendered invisibly in the same grid cell, so the panel is as tall as the longest scene at any width and never jumps or clips while typing. */}
        <div className="grid px-[26px] py-[22px] font-mono text-[13.5px] leading-[1.85] text-[#CFCAC2] max-sm:px-4 max-sm:text-[12px]">
          {SCENES.map((s) => (
            <pre key={s.tab} aria-hidden className={`${panelText} invisible`}>
              ❯ {s.cmd}
              {'\n'}
              {s.out}█
            </pre>
          ))}
          <pre role="tabpanel" aria-live="polite" className={panelText}>
            <span className="text-[var(--accent)]">❯</span> {highlight(SCENES[scene].cmd)}
            {'\n'}
            {highlight(out.slice(0, chars))}
            <span className="inline-block h-[15px] w-2 animate-[blink_1s_steps(1)_infinite] bg-[var(--accent)] align-[-3px]" />
          </pre>
        </div>

        {/* status bar */}
        <div className="flex min-h-[34px] flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-[#0F0E0D] px-4 font-mono text-[11.5px] text-[#6E6A64]">
          <span className="flex gap-4">
            <span><span className="text-[var(--accent)]">●</span> x86_64</span>
            <span>/usr/local</span>
            <span>zsh</span>
          </span>
          {done ? (
            <span style={{ color: scene === 0 ? '#F2685A' : '#7FD18B' }}>{scene === 0 ? '✗ exit 1' : '✓ exit 0'}</span>
          ) : (
            <span>{['|', '/', '-', '\\'][Math.floor(chars / 6) % 4]} running</span>
          )}
        </div>
      </div>
    </div>
    </>
  )
}

function Home() {
  return (
    <>
      <SiteHeader />

      <section id="top" className="mx-auto flex max-w-[1120px] flex-col items-center px-7 pb-24 text-center">
        <AsciiMug className="animate-[fade-up_.9s_cubic-bezier(.2,.7,.2,1)_both]" />
        <h1 className="mt-5 text-[clamp(44px,9vw,64px)] font-bold leading-[1.1] tracking-[-0.04em]">Intel brew</h1>
        <p className="mt-4 max-w-[640px] text-[19px] leading-[1.7] text-[#9A958D]">
          The official installer only supports Apple Silicon.
          <br />
          Intel brew installs vanilla Homebrew on <span className="text-[#F2EFE9]">x86_64</span> macOS, Intel Macs and Hackintosh alike, in one line.
        </p>
        <CopyCommand />
        <p className="mt-3.5 text-[13px] text-[#6E6A64]">macOS 11+ · Requires Xcode Command Line Tools · Open source, BSD-2-Clause</p>
      </section>

      <section id="demo" className="mx-auto flex max-w-[1120px] flex-col gap-4 px-7 pb-[120px] pt-6">
        <DemoTerminal />
      </section>

      <section id="features" className="mx-auto flex max-w-[1120px] flex-col gap-10 px-7 pb-[120px]">
        <h2 className="text-center text-[clamp(30px,5vw,40px)] font-bold leading-[1.25] tracking-[-0.03em]">
          It installs Homebrew. <span className="text-[#8E8A83]">Nothing else.</span>
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          {FEATURES.map((f) => (
            <div key={f.n} className="flex flex-col gap-3.5 rounded-[14px] border border-white/[0.08] bg-[#121110] p-7">
              <div className="flex items-start justify-between gap-3">
                <pre aria-hidden className="m-0 font-mono text-xs leading-[1.45] text-[var(--accent)] opacity-90">{f.art}</pre>
                <span className="font-mono text-xs text-[#6E6A64]">{f.n}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.01em]">{f.title}</h3>
              <p className="text-[15px] leading-[1.75] text-[#8E8A83]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto flex max-w-[820px] flex-col gap-8 px-7 pb-[120px]">
        <h2 className="text-center text-[clamp(30px,5vw,40px)] font-bold leading-[1.25] tracking-[-0.03em]">FAQ</h2>
        <div className="flex flex-col border-t border-white/10">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-white/10">
              <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="shrink-0 font-mono text-xl text-[var(--accent)] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mb-6 text-[15px] leading-[1.8] text-[#8E8A83]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
