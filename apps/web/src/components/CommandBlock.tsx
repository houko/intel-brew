import { useState } from 'react'

export function CommandBlock({ command, label }: { command: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/14 bg-surface/85 py-2 pr-2 pl-4 text-left shadow-[0_0_0_1px_rgb(255_181_71/0.05),0_20px_60px_-20px_rgb(255_181_71/0.25)] backdrop-blur">
      <code className="flex-1 overflow-x-auto py-2 font-mono text-sm whitespace-nowrap [scrollbar-width:none]">
        <span className="text-brew select-none" aria-hidden="true">
          ${' '}
        </span>
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        data-copied={copied || undefined}
        className="min-w-21 flex-none cursor-pointer rounded-lg bg-linear-to-b from-[#ffc566] to-brew-deep px-4 py-2.5 text-sm font-semibold text-[#1a1206] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brew active:translate-y-px data-copied:bg-ok data-copied:bg-none"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}
