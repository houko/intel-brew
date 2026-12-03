import { useEffect, useRef, useState } from 'react'

const W = 70
const H = 31
const L = 15
const R = 48
const TOP = 9
const BOT = 28
const SHADE = ' .:-=+*#%@'

function hash(x: number, y: number, k: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453
  return n - Math.floor(n)
}

/** One frame: a = glass and foam (cream), b = beer and bubbles (accent color) */
export function renderMug(frame: number, bubbleFrame: number, boost: boolean) {
  const t = frame * 0.08
  const bt = bubbleFrame * 0.08
  const A = Array.from({ length: H }, () => new Array<string>(W).fill(' '))
  const B = Array.from({ length: H }, () => new Array<string>(W).fill(' '))

  // beer
  for (let y = TOP + 3; y < BOT; y++) {
    for (let x = L + 2; x < R - 1; x++) {
      const depth = (y - TOP) / (BOT - TOP)
      const wave = 0.12 * Math.sin(x * 0.35 + t * 1.7 + y * 0.2) + 0.08 * Math.sin(x * 0.12 - t * 0.9)
      const edge = Math.min(x - L, R - x) < 4 ? -0.12 : 0
      const v = 0.55 - depth * 0.28 + wave + edge
      B[y][x] = SHADE[Math.max(1, Math.min(5, Math.round(v * 9)))]
    }
  }

  // bubbles (more and faster on hover)
  const count = boost ? 34 : 16
  const span = BOT - (TOP + 3)
  for (let i = 0; i < count; i++) {
    const sp = 0.6 + hash(i, 1, 0) * 1.1
    const py = BOT - 1 - Math.floor((bt * sp * 6 + hash(i, 2, 0) * span) % span)
    const px = L + 4 + Math.floor(hash(i, 3, 0) * (R - L - 8)) + Math.round(Math.sin(t * 2 + i) * 0.7)
    if (py > TOP + 2 && py < BOT && px > L + 1 && px < R - 1) {
      B[py][px] = py < TOP + 8 ? 'O' : i % 3 === 0 ? 'o' : '°'
    }
  }

  // foam
  for (let x = L - 1; x <= R + 1; x++) {
    const u = (x - (L + R) / 2) / ((R - L) / 2 + 1)
    const dome = Math.round(2.8 * Math.sqrt(Math.max(0, 1 - u * u)))
    const top = TOP - 1 - dome + Math.round(0.8 * Math.sin(x * 0.5 + t * 1.3) + 0.5 * Math.sin(x * 1.1 - t * 2.1))
    let bottom = TOP + 2
    if (x <= L + 1 || x >= R - 1) {
      bottom = TOP + 2 + Math.floor(hash(x, 11, 0) * 4) + Math.round(Math.sin(t * 0.7 + x) * 0.6)
    }
    for (let y = Math.max(0, top); y <= bottom && y < H; y++) {
      const r = hash(x, y, Math.floor(t * 2.5))
      let c = r < 0.45 ? 'o' : r < 0.7 ? 'O' : r < 0.88 ? '0' : '@'
      if (y === top) c = r < 0.6 ? '.' : 'o'
      if (y === bottom && bottom > TOP + 2) c = "'"
      A[y][x] = c
      B[y][x] = ' '
    }
    if (hash(x, 9, Math.floor(t * 3)) > 0.975 && top - 2 >= 0) A[top - 2][x] = '°'
  }

  // glass walls, highlight, base
  for (let y = TOP; y <= BOT; y++) {
    if (A[y][L] === ' ') { A[y][L] = '@'; A[y][L + 1] = '%' }
    if (A[y][R] === ' ') { A[y][R] = '@'; A[y][R - 1] = '%' }
    if (y > TOP + 4 && y < BOT - 2) A[y][L + 4] = y % 2 ? ':' : '|'
  }
  for (let x = L; x <= R; x++) {
    A[BOT][x] = '@'
    A[BOT + 1][x] = x === L || x === R ? ' ' : '"'
    B[BOT][x] = ' '
  }

  // handle
  const cx = R + 4, cy = 19, rx = 7, ry = 6.5
  for (let y = 8; y < 29; y++) {
    for (let x = R + 2; x < W; x++) {
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry)
      if (d > 0.74 && d < 1.06) A[y][x] = d < 0.84 ? '%' : d < 0.97 ? '@' : '#'
    }
  }

  return {
    a: A.map((r) => r.join('')).join('\n'),
    b: B.map((r) => r.join('')).join('\n'),
  }
}

export function AsciiMug({ className = '' }: { className?: string }) {
  const [frame, setFrame] = useState(0)
  const bubble = useRef(0)
  const boost = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      bubble.current += boost.current ? 3.2 : 1
      setFrame((f) => f + 1)
    }, 80)
    return () => clearInterval(id)
  }, [])

  const art = renderMug(frame, bubble.current, boost.current)

  return (
    <div
      role="img"
      aria-label="ASCII art: a glass of beer with rising bubbles"
      onMouseEnter={() => (boost.current = true)}
      onMouseLeave={() => (boost.current = false)}
      className={`relative select-none whitespace-pre font-mono leading-none tracking-normal text-[clamp(6.5px,1.95vw,14px)] ${className}`}
    >
      <pre aria-hidden className="m-0 font-[inherit] text-[#CFCAC2]">{art.a}</pre>
      <pre
        aria-hidden
        className="absolute left-0 top-0 m-0 font-[inherit] text-[var(--accent)] [text-shadow:0_0_14px_color-mix(in_srgb,var(--accent)_35%,transparent)]"
      >
        {art.b}
      </pre>
    </div>
  )
}
