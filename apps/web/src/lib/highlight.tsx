import type { ReactNode } from 'react'

/** Lightweight shell highlighting for the demo terminal and install command. */
const COLORS = {
  def: '#CFCAC2',
  cmd: '#F2EFE9',
  flag: '#E8B86B',
  str: '#A8C98A',
  path: '#8FC1C9',
  vr: '#E59AA8',
  arrow: '#FF7A45',
  ok: '#7FD18B',
  err: '#F2685A',
  dim: '#8E8A83',
} as const

const KINDS = [null, 'err', 'arrow', 'ok', 'dim', 'str', 'vr', 'path', 'flag', 'cmd'] as const

const RE =
  /(Error:)|(==>)|(✓)|(\[dry-run\]|\[y\/N\]|\[\?\])|(")|(\$\(|\)(?=")|\$[A-Z_]+)|(https?:\/\/[^\s")]+|(?<![\w])…?\/[\w@.\-\/…]+)|(\s--?[a-zA-Z][\w-]*)|((?<![\w\/])(?:bash|brew|curl|git|mkdir|chown|ln|make)\b)/g

export function highlight(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let i = 0
  for (const m of text.matchAll(RE)) {
    const idx = m.index ?? 0
    if (idx > last) out.push(<span key={i++} style={{ color: COLORS.def }}>{text.slice(last, idx)}</span>)
    const k = KINDS.findIndex((_, n) => n > 0 && m[n] !== undefined)
    const kind = (KINDS[k] ?? 'def') as keyof typeof COLORS
    out.push(<span key={i++} style={{ color: COLORS[kind] }}>{m[0]}</span>)
    last = idx + m[0].length
  }
  if (last < text.length) out.push(<span key={i++} style={{ color: COLORS.def }}>{text.slice(last)}</span>)
  return out
}
