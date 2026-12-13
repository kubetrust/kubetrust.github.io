import { useEffect, useState } from 'react'
import { GlassStyles } from '@/components/liquid-glass'
import { LogoMark, GitHubIcon } from '@/lib/icons'
import { REPO_URL } from '@/lib/content'
import HeroTrace from '@/sections/HeroTrace'
import DashboardProof from '@/sections/DashboardProof'
import Features from '@/sections/Features'
import Architecture from '@/sections/Architecture'
import Install from '@/sections/Install'
import Footer from '@/sections/Footer'

const NAV = [
  { href: '#dashboard', label: 'Dashboard' },
  { href: '#features', label: 'Features' },
  { href: '#architecture', label: 'How it works' },
  { href: '#install', label: 'Install' },
]

function Header() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'border-b border-line bg-ink/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center px-5">
        <a href="#top" className="flex items-center gap-2" aria-label="kubetrust home">
          <LogoMark className="size-7 opacity-90" />
          <span className="text-[20px] font-semibold tracking-[-0.04em] text-white">kubetrust</span>
        </a>
        <nav className="ml-8 hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-lg px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  const [mode, setMode] = useState<'webhook' | 'map'>('webhook')

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-ink text-slate-200">
      <GlassStyles />
      <a
        href="#dashboard"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:outline focus:outline-2 focus:outline-teal"
      >
        Skip to content
      </a>
      <Header />

      <nav
        className="fixed inset-x-0 top-16 z-40 flex items-center gap-1 overflow-x-auto border-b border-line bg-ink/90 px-4 py-1.5 backdrop-blur-md md:hidden"
        aria-label="Sections"
      >
        {NAV.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className="shrink-0 rounded-lg px-3 py-1 text-[13px] text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            {n.label}
          </a>
        ))}
      </nav>

      <main>
        <HeroTrace />
        <div id="dashboard" className="scroll-mt-20">
          <DashboardProof />
        </div>
        <div id="features" className="scroll-mt-20">
          <Features />
        </div>
        <div id="architecture" className="scroll-mt-20">
          <Architecture mode={mode} setMode={setMode} />
        </div>
        <div id="install" className="scroll-mt-20">
          <Install />
        </div>
      </main>

      <Footer />
    </div>
  )
}
