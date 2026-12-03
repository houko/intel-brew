import { useState } from 'react'

export function CommandBlock({ command, label }: { command: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="command">
      <code>
        <span className="prompt" aria-hidden="true">$ </span>
        {command}
      </code>
      <button type="button" onClick={copy} aria-label={label}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}
