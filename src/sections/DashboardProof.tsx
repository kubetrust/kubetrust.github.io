import { useState } from 'react'
import { SCREENSHOTS } from '@/lib/content'

type ShotKey = (typeof SCREENSHOTS)[number]['key']

export default function DashboardProof() {
  const [tab, setTab] = useState<ShotKey>('workloads')
  const active = SCREENSHOTS.find((s) => s.key === tab) ?? SCREENSHOTS[0]

  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            The dashboard rides on the webhook.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-400">
            The same binary that mutates serves a seven-page admin UI. Port-forward and
            you are looking at your cluster's trust posture: live counters, per-certificate
            expiry, and the admission event stream. Real captures from a running install.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dashboard pages">
          {SCREENSHOTS.map((s, i) => (
            <button
              key={s.key}
              id={`tab-${s.key}`}
              role="tab"
              aria-selected={tab === s.key}
              aria-controls="dashboard-shot"
              tabIndex={tab === s.key ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
                e.preventDefault()
                const next = SCREENSHOTS[(i + (e.key === 'ArrowRight' ? 1 : SCREENSHOTS.length - 1)) % SCREENSHOTS.length]
                setTab(next.key)
                document.getElementById(`tab-${next.key}`)?.focus()
              }}
              onClick={() => setTab(s.key)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                tab === s.key
                  ? 'border-teal/50 bg-teal/10 text-teal'
                  : 'border-line text-slate-400 hover:border-slate-500 hover:text-white'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      <figure className="reveal mt-10">
        <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          {/* Traffic-light rail: the capture reads as a real window. */}
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate font-mono text-[12px] text-slate-400">
              localhost:18080/{tab === 'overview' ? '' : tab}
            </span>
          </div>
          <img
            id="dashboard-shot"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            key={tab}
            src={`./shots/dark-${tab}.webp`}
            alt={`kubetrust dashboard, ${active.title} page: ${active.caption}`}
            width={1600}
            height={1000}
            className="w-full"
          />
        </div>
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-[13.5px]">
          <span className="font-medium text-slate-300">{active.caption}</span>
          <span className="shrink-0 text-slate-400">light theme available</span>
        </figcaption>
      </figure>
    </section>
  )
}
