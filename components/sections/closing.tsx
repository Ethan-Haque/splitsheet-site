import { ArrowUpRight } from 'lucide-react'
import { Container, Logo, buttonClass } from '@/components/ui/primitives'
import { APP_URL, AUTHOR, REPOS, SIGNUP_URL } from '@/lib/site'

// The page closes the way a ledger does: a final line, a double rule, and the
// account marked settled. The word stands in for a figure on purpose: the page
// shows no balance it didn't get from the vendored math.
export function FinalCta() {
  return (
    <section id="start" aria-labelledby="cta-title" className="border-t border-foreground/15 pt-20 pb-16 sm:pt-28 sm:pb-24">
      <Container className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-8 lg:col-start-3" data-reveal>
          <div className="flex items-baseline justify-between gap-4 border-t border-foreground/80 py-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span>Closing balance</span>
            <span className="text-primary">Settled</span>
          </div>
          <div className="rule-double" aria-hidden />

          <h2
            id="cta-title"
            className="mt-12 text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-balance sm:text-6xl xl:text-7xl"
          >
            Start your next trip.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Free to use. Create an account, start a trip, and send the link to the group.
          </p>
          <a href={SIGNUP_URL} className={`${buttonClass('primary', 'lg')} mt-10`}>
            Create your trip
            <ArrowUpRight aria-hidden />
          </a>
        </div>
      </Container>
    </section>
  )
}

export function Footer() {
  const links = [
    { href: APP_URL, label: 'Open the app' },
    { href: SIGNUP_URL, label: 'Create an account' },
    { href: AUTHOR.portfolio, label: 'Portfolio' },
    { href: AUTHOR.github, label: 'GitHub' },
    { href: AUTHOR.linkedin, label: 'LinkedIn' },
    ...[REPOS.web, REPOS.api, REPOS.site].map((r) => ({ href: r.url, label: r.name })),
  ]

  return (
    // The bottom padding keeps the last line clear of the fixed sheet tabs.
    <footer className="border-t border-foreground/15 pb-24">
      <Container className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-2">
          <Logo />
        </div>
        <nav aria-label="Footer" className="lg:col-span-10">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-foreground hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs text-muted-foreground">
            © 2026 {AUTHOR.name} · MIT licensed
          </p>
        </nav>
      </Container>
    </footer>
  )
}
