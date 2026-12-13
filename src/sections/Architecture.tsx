import { GlassCard } from '@/components/liquid-glass'

const WEBHOOK = [
  ['secret', 'Custom CA stored in a Secret'],
  ['bundle', "trust-manager's Bundle CRD merges it with system CAs"],
  ['configmap', 'One ConfigMap holds the finished trust bundle'],
  ['pod', 'The webhook mounts it into every labeled pod'],
] as const

const MAP = [
  ['secret', 'Same Secret and Bundle, same ConfigMap'],
  ['policy', 'MutatingAdmissionPolicy evaluates CEL in the API server'],
  ['pod', 'Pods are mutated in-process, no TLS round trip'],
  ['limit', 'Requires Kubernetes 1.36+, where the MAP API is GA'],
] as const

export default function Architecture({
  mode,
  setMode,
}: {
  mode: 'webhook' | 'map'
  setMode: (m: 'webhook' | 'map') => void
}) {
  const steps = mode === 'webhook' ? WEBHOOK : MAP
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="reveal grid items-start gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            Store. Bundle. Inject.
          </h2>
          <p className="mt-4 max-w-prose text-[17px] leading-relaxed text-slate-400">
            Custom CAs live in Secrets. trust-manager's Bundle CRD merges them with the
            system CAs into one ConfigMap. The admission engine decides how pods receive
            it. Both engines share the same configuration: one namespace label, one bundle.
          </p>

          <div
            className="mt-7 inline-flex rounded-xl border border-line bg-panel p-1"
            role="group"
            aria-label="Admission engine"
          >
            {(['webhook', 'map'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`rounded-lg px-4 py-2 font-mono text-[13px] transition-colors ${
                  mode === m ? 'bg-teal/15 text-teal' : 'text-slate-400 hover:text-white'
                }`}
              >
                {m === 'webhook' ? 'webhook mode' : 'map mode'}
              </button>
            ))}
          </div>

          <ol className="mt-7 divide-y divide-line border-y border-line">
            {steps.map(([key, text], i) => (
              <li key={key} className="flex items-baseline gap-4 py-3.5">
                <span className="font-mono text-[12px] text-teal">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[15px] text-slate-200">{text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[13.5px] text-slate-400">
            Switch with one value: <code className="font-mono text-slate-400">engine.mode</code>. Nothing
            else in your configuration changes.
          </p>
        </div>

        <GlassCard className="p-3 sm:p-4" tint={0.5} blur={8}>
          {/* The diagram was drawn on a light ground with white labels; give it that ground. */}
          <div className="rounded-[20px] bg-[#eef2f8] p-3 sm:p-5">
            <img
              src="./media/architecture.svg"
              alt={
                mode === 'webhook'
                  ? 'Custom CA Secret and System CAs feed a trust-manager Bundle, which produces a ConfigMap; the kubetrust webhook then mounts that ConfigMap into labeled pods.'
                  : 'The same Bundle and ConfigMap feed a MutatingAdmissionPolicy evaluated by the API server, which mutates labeled pods in-process without a TLS round trip.'
              }
              className="w-full"
            />
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
