import { useEffect, useState } from 'react'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassStyles } from '@/components/liquid-glass'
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
        <a href="#top" className="flex items-center gap-2.5" aria-label="kubetrust home">
          <LogoMark className="size-8" />
          <span className="text-[17px] font-semibold tracking-tight text-white">kubetrust</span>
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
          <GlassButtonGroup aria-label="Repository">
            <GlassButtonGroupItem className="sm:[--glass-open:1]" reveal="GitHub">
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                <GitHubIcon className="size-4" />
              </a>
            </GlassButtonGroupItem>
          </GlassButtonGroup>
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
      <Header />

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
