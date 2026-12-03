import { Link } from '@tanstack/react-router'
import { Logo } from './Logo'

export const REPO = 'https://github.com/houko/intel-brew'

const navLink = 'p-3 text-[#8E8A83] hover:text-white max-sm:px-2'

export function SiteHeader() {
  return (
    <header>
      <nav className="mx-auto flex min-h-[68px] max-w-[1120px] flex-wrap items-center justify-between gap-3 px-7 max-sm:gap-1 max-sm:px-5">
        <Link to="/" hash="top" className="flex items-center gap-2.5 font-mono text-[15px] font-semibold">
          <Logo size={28} />
          <span>
            intel<span className="text-[var(--accent)]">-</span>brew
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-0.5 text-sm">
          <span className="hidden sm:contents">
            <Link to="/" hash="demo" className={navLink}>
              Demo
            </Link>
            <Link to="/" hash="features" className={navLink}>
              Features
            </Link>
            <Link to="/" hash="faq" className={navLink}>
              FAQ
            </Link>
            <a href={`${REPO}#readme`} className={navLink}>
              Docs
            </a>
          </span>
          <Link to="/compatibility" className={`${navLink} data-[status=active]:text-white`}>
            Compatibility
          </Link>
          <a href={REPO} className="ml-1.5 inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/12 px-3.5 font-medium">
            GitHub
          </a>
        </div>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-[1120px] flex-wrap justify-between gap-4 px-7 pt-7 pb-10 text-[13px] text-[#6E6A64]">
        <span className="inline-flex items-center gap-2 font-mono">
          <Logo size={18} />
          intel-brew · houko · BSD-2-Clause
        </span>
        <span>Unofficial project. Not affiliated with Homebrew or Intel.</span>
      </div>
    </footer>
  )
}
