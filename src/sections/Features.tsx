import { TagIcon, RotateIcon, BundleIcon, EngineIcon, DashboardIcon, TuneIcon } from '@/lib/icons'
import { FEATURES } from '@/lib/content'

const ICONS = { tag: TagIcon, rotate: RotateIcon, bundle: BundleIcon, engine: EngineIcon, dashboard: DashboardIcon, tune: TuneIcon } as const

/** A numbered feature list on ruled bands, not a card grid: the sequence is the point. */
export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="reveal max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
          What you get, and what you stop doing.
        </h2>
      </div>

      <ul className="mt-12 border-t border-line">
        {FEATURES.map((f, i) => {
          const Icon = ICONS[f.icon]
          return (
            <li key={f.title} className="reveal group grid gap-3 border-b border-line py-7 sm:grid-cols-[64px_1fr_1.4fr] sm:items-baseline sm:gap-8">
              <div className="flex items-center gap-3 sm:block">
                <span className="font-mono text-sm text-teal">{String(i + 1).padStart(2, '0')}</span>
                <Icon className="size-6 text-slate-500 transition-colors duration-300 group-hover:text-gold sm:mt-4 sm:size-7" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-white">{f.title}</h3>
              <p className="max-w-prose text-[15px] leading-relaxed text-slate-400">{f.body}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
