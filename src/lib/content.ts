export const HELM_REPO = `helm repo add kubetrust https://kubetrust.github.io/kubetrust
helm repo update`

export const HELM_INSTALL = `helm install kubetrust kubetrust/kubetrust \\
  --namespace kubetrust-system --create-namespace`

/** The hero CTA copies both steps: the one-liner alone fails on a fresh cluster. */
export const HELM_FULL = `${HELM_REPO}
${HELM_INSTALL}`

export const ENABLE_NS = `kubectl label namespace production kubetrust=enabled`

export const VERIFY = `kubectl get pods -n kubetrust-system`

export const REPO_URL = "https://github.com/kubetrust/kubetrust"

export const FEATURES = [
  {
    title: "One label, whole namespace",
    body: "Label a namespace kubetrust=enabled and every pod in it gets the trust bundle: deployments, statefulsets, daemonsets, jobs, cronjobs, even bare pods.",
    icon: "tag",
  },
  {
    title: "Rotation without downtime",
    body: "CA certificates rotate through trust-manager's Bundle CRD. New pods mount the current bundle at admission; running pods pick up changes on restart. No image rebuilds, no application outage.",
    icon: "rotate",
  },
  {
    title: "trust-manager native",
    body: "The chart installs cert-manager trust-manager as a subchart. System CAs plus your custom CAs become one ConfigMap the webhook mounts.",
    icon: "bundle",
  },
  {
    title: "Two engines, one config",
    body: "Webhook mode runs on any supported Kubernetes. On 1.36+, switch to MutatingAdmissionPolicy CEL: in-process mutation, no TLS round trip.",
    icon: "engine",
  },
  {
    title: "Built-in admin dashboard",
    body: "Seven pages served by the webhook binary: overview, namespaces, workloads, bundle expiry, live events, audit log, settings. Read-only mode included.",
    icon: "dashboard",
  },
  {
    title: "Exclusions and overrides",
    body: "Per-namespace workload exclusions and mount-path overrides via annotations. The dashboard manages them without kubectl.",
    icon: "tune",
  },
] as const

export const SCREENSHOTS = [
  { key: "overview", title: "Overview", caption: "Live counters and the injection sparkline" },
  { key: "workloads", title: "Workloads", caption: "Protected, missing and excluded, by kind" },
  { key: "bundle", title: "Trust bundle", caption: "Per-certificate expiry inspector" },
  { key: "namespaces", title: "Namespaces", caption: "Enable protection per namespace" },
] as const
