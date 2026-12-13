import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { HELM_REPO, HELM_INSTALL, ENABLE_NS, VERIFY, REPO_URL } from '@/lib/content'

const STEPS = [
  { title: 'Add the Helm repo', cmd: HELM_REPO },
  { title: 'Install the chart', cmd: HELM_INSTALL },
  { title: 'Turn protection on per namespace', cmd: ENABLE_NS },
  { title: 'Verify the webhook is running', cmd: VERIFY },
]

async function copy(text: string, done: () => void) {
  try {
    await navigator.clipboard.writeText(text)
    done()
  } catch {
    /* clipboard blocked: the user can select and copy by hand */
  }
}

function StepCard({ i, title, cmd }: { i: number; title: string; cmd: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <GlassCard className="flex h-full min-w-0 flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-base font-semibold text-white">
          <span className="mr-2.5 font-mono text-sm text-teal">{String(i + 1).padStart(2, '0')}</span>
          {title}
        </h3>
        <button
          onClick={() => copy(cmd, () => { setCopied(true); setTimeout(() => setCopied(false), 1600) })}
          className="shrink-0 rounded-lg border border-line px-3.5 py-2 font-mono text-[12px] text-slate-300 transition-colors hover:border-teal/50 hover:text-teal"
          aria-label={copied ? 'Copied' : `Copy command for step ${i + 1}`}
        >
          {copied ? 'copied' : 'copy'}
        </button>
      </div>
      <pre className="mt-3 min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-black/40 p-3.5 font-mono text-[12.5px] leading-relaxed text-slate-200 sm:break-normal">
        <code>{cmd}</code>
      </pre>
    </GlassCard>
  )
}

export default function Install() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="reveal max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
          Four commands to a protected cluster.
        </h2>
        <p className="mt-4 max-w-prose text-[17px] leading-relaxed text-slate-400">
          The chart installs trust-manager as a subchart, generates webhook TLS through
          Helm hooks, and serves the dashboard. Kubernetes 1.25+ (1.36+ for map mode)
          and Helm 3 are the only prerequisites.
        </p>
      </div>

      <ol className="mt-10 grid gap-5 md:grid-cols-2">
        {STEPS.map((step, i) => (
          <li key={step.title} className="reveal min-w-0">
            <StepCard i={i} title={step.title} cmd={step.cmd} />
          </li>
        ))}
      </ol>

      {/* The three things an SRE checks before installing an admission webhook. */}
      <div className="reveal mt-10 rounded-2xl border border-line bg-panel p-5 sm:p-6">
        <h3 className="text-base font-semibold text-white">Where it lands, and what if it fails</h3>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-[14.5px] leading-relaxed text-slate-300 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[12px] uppercase tracking-wide text-slate-500">Mount paths</dt>
            <dd className="mt-1">
              <code className="font-mono text-slate-200">/etc/ssl/certs/</code> and{' '}
              <code className="font-mono text-slate-200">/var/lib/ca-certificates/ca-bundle.pem</code>, from one
              ConfigMap via subPath.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[12px] uppercase tracking-wide text-slate-500">Failure policy</dt>
            <dd className="mt-1">
              The webhook fails open (<code className="font-mono text-slate-200">failurePolicy: Ignore</code>):
              if it is down, pods still schedule, just without the bundle.{' '}
              <code className="font-mono text-slate-200">helm uninstall kubetrust</code> is the full exit.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[12px] uppercase tracking-wide text-slate-500">Rotation</dt>
            <dd className="mt-1">
              New pods get the current bundle at admission. Running pods keep their mount until restarted, so
              rotate proactively or restart the workload.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[12px] uppercase tracking-wide text-slate-500">Engine modes</dt>
            <dd className="mt-1">
              <code className="font-mono text-slate-200">engine.mode: webhook</code> (any supported cluster) or{' '}
              <code className="font-mono text-slate-200">map</code> (Kubernetes 1.36+, CEL in the API server).
            </dd>
          </div>
        </dl>
      </div>

      <p className="reveal mt-8 text-[15px] text-slate-400">
        Prefer a release tarball?{' '}
        <a
          href={`${REPO_URL}/releases/download/v2.0.0/kubetrust-2.0.0.tgz`}
          className="font-medium text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
        >
          Download kubetrust-2.0.0.tgz
        </a>{' '}
        from the GitHub release.
      </p>
    </section>
  )
}
