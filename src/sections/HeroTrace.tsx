import { GlassCard, GlassButton, GlassActionButton } from '@/components/liquid-glass'
import { HELM_INSTALL, REPO_URL } from '@/lib/content'

const STOPS = [
  { name: 'namespace', detail: 'kubetrust=enabled' },
  { name: 'webhook', detail: 'admission review' },
  { name: 'bundle', detail: 'trust-manager ConfigMap' },
  { name: 'pod', detail: 'mounted, no rebuild' },
]

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    /* clipboard blocked: the command is printed in the install section */
  }
}

/**
 * The hero is the admission path, drawn on the product itself: the dashboard screenshot is
 * the field, so the glass sits on real UI with real colour to bend. The trace overlays the
 * bottom of it, where a real cluster's admission decisions are listed.
 */
export default function HeroTrace() {
  return (
    <section className="relative overflow-hidden pt-24">
      <div className="mx-auto w-full max-w-6xl px-5">
        <h1 className="max-w-3xl text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.03] tracking-[-0.032em] text-white">
          Your CA rotates.
          <span className="block text-slate-400">Nothing gets rebuilt.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-slate-300 sm:text-[17px]">
          kubetrust mounts a CA trust bundle into every pod in a labeled namespace:
          custom CAs plus system CAs, bundled by cert-manager trust-manager. One label
          turns protection on.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-4">
          <GlassActionButton
            size="lg"
            onAction={() => copy(HELM_INSTALL)}
            successLabel="Copied"
            pendingLabel="Copying"
            resetAfter={2400}
          >
            Copy install command
          </GlassActionButton>
          <GlassButton asChild className="!h-12">
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              Read the source
            </a>
          </GlassButton>
          <a
            href="#install"
            className="text-sm text-slate-400 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white hover:decoration-slate-400"
          >
            Or follow the four-step install
          </a>
        </div>
      </div>

      {/* The product as the field: the dashboard screenshot, full bleed in the band. */}
      <div className="relative mx-auto mt-9 w-full max-w-[1400px] px-3 sm:px-6">
        <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-panel shadow-[0_50px_120px_-40px_rgba(50,108,229,0.5)] sm:rounded-[34px]">
          <img
            src="./shots/dark-overview.webp"
            alt=""
            aria-hidden
            width={1600}
            height={1000}
            className="h-[380px] w-full object-cover object-top sm:h-[430px]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#070b11] via-[#070b11]/35 to-transparent" />
          {/* A real light table under the glass: the band's own glow, so the card refracts
              something instead of sitting on black. */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[300px] bg-[radial-gradient(70%_120%_at_28%_100%,rgba(45,212,191,0.55),transparent_60%),radial-gradient(60%_120%_at_72%_100%,rgba(50,108,229,0.85),transparent_65%),radial-gradient(45%_90%_at_50%_100%,rgba(244,180,0,0.35),transparent_70%)] blur-[2px]"
          />

          <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-5">
            <GlassCard className="px-3 py-3 sm:px-5" tint={0.5} blur={10} live>
              <div className="relative">
                <ol className="flex flex-wrap items-center justify-between gap-1.5 sm:flex-nowrap sm:gap-3" aria-label="Admission path">
                  {STOPS.map((stop, i) => (
                    <li
                      key={stop.name}
                      className="relative z-10 flex min-w-0 flex-auto items-center gap-1.5 rounded-full bg-white/10 py-1 pl-1 pr-2 ring-1 ring-white/15 backdrop-blur-sm sm:flex-none sm:gap-2.5 sm:pr-4"
                    >
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-teal/90 font-mono text-[10px] font-semibold text-[#04141a] sm:size-6 sm:text-[11px]">
                        {i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-mono text-[10.5px] font-medium text-white sm:text-[12.5px]">
                          {stop.name}
                        </span>
                        <span className="hidden truncate text-[10.5px] text-slate-400 sm:block">{stop.detail}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div aria-hidden className="absolute inset-x-0 top-1/2 -z-0 hidden h-px -translate-y-1/2 bg-white/25 sm:block">
                  <span className="trace-pulse absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.6)]" />
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[11.5px] text-slate-400">
          chart 2.0.0 · app 2.0.0 · Apache-2.0 · engines: webhook or MutatingAdmissionPolicy
        </p>
      </div>
    </section>
  )
}
