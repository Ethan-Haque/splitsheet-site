import { ArrowUpRight, Calculator, Radio, Server, WifiOff, type LucideIcon } from 'lucide-react'
import { GitHubMark } from '@/components/ui/github-mark'
import { Container, Eyebrow } from '@/components/ui/primitives'
import { AUTHOR, REPOS, STATIC_ADR_URL, VENDOR_ADR_URL } from '@/lib/site'

type Note = { icon: LucideIcon; title: string; body: string; href?: { url: string; label: string } }

const NOTES: Note[] = [
  {
    icon: Server,
    title: 'Three small pieces',
    body: 'A Next.js 16 / React 19 app, an Express 5 API on PostgreSQL, and this page: a static export served by nginx, with no server of its own.',
    href: { url: STATIC_ADR_URL, label: 'Why static' },
  },
  {
    icon: Radio,
    title: 'Live by default',
    body: 'Edits are applied optimistically, then streamed to everyone viewing the trip over server-sent events, with presence and echo suppression.',
  },
  {
    icon: WifiOff,
    title: 'Offline-first',
    body: 'An installable PWA. A service worker caches trips you’ve opened and queues offline edits until you reconnect.',
  },
  {
    icon: Calculator,
    title: 'One source of money math',
    body: 'The demo at the top runs the app’s own split and settle-up code, copied unchanged and pinned by checksum in CI, so this page can’t disagree with the product.',
    href: { url: VENDOR_ADR_URL, label: 'ADR 0002' },
  },
]

/** The portfolio angle, kept below the call to action so it never gets in a traveler's way. */
export function BuiltWith() {
  return (
    <section id="built-with" aria-labelledby="built-title" className="border-t border-border py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow>For the curious</Eyebrow>
            <h2 id="built-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              How it’s built
            </h2>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              Splitsheet is designed and built end to end by{' '}
              <a href={AUTHOR.portfolio} className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                {AUTHOR.name}
              </a>
              . All of the code is open.
            </p>
            <ul className="mt-6 space-y-2">
              {Object.values(REPOS).map((r) => (
                <li key={r.name}>
                  <a
                    href={r.url}
                    className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-foreground"
                  >
                    <GitHubMark className="size-4" />
                    {r.name}
                    <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {NOTES.map((n) => (
              <li key={n.title} className="rounded-2xl border border-border bg-card p-6" data-reveal>
                <n.icon className="size-5 text-primary" aria-hidden />
                <h3 className="mt-4 font-semibold tracking-tight">{n.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">{n.body}</p>
                {n.href && (
                  <a
                    href={n.href.url}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {n.href.label}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
