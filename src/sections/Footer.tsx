import { LogoMark, GitHubIcon } from '@/lib/icons'
import { REPO_URL } from '@/lib/content'

const LINKS = [
  { href: REPO_URL, label: 'GitHub' },
  { href: `${REPO_URL}/releases/tag/v2.0.0`, label: 'Releases' },
  { href: `${REPO_URL}/blob/main/README.md`, label: 'Docs' },
  { href: 'https://kubetrust.github.io/kubetrust/index.yaml', label: 'Helm repo' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <LogoMark className="size-7" />
          <span className="text-sm text-slate-400">
            kubetrust · Apache-2.0 · Not affiliated with the Kubernetes authors
          </span>
        </div>
        <nav className="flex flex-wrap items-center gap-5" aria-label="Footer">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a href={REPO_URL} target="_blank" rel="noreferrer" aria-label="GitHub repository" className="text-slate-400 transition-colors hover:text-white">
            <GitHubIcon className="size-5" />
          </a>
        </nav>
      </div>
    </footer>
  )
}
