import { ArrowRight } from 'lucide-react'
import { Container, Logo, buttonClass } from '@/components/ui/primitives'
import { APP_URL, AUTHOR, REPOS, SIGNUP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-24">
      <Container>
        <div
          className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20"
          data-reveal
        >
          <div className="sheet-grid absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden />
          <h2 id="cta-title" className="relative mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
            Start the sheet for your next trip.
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-lg text-pretty opacity-90">
            Friends don’t need an account to be added.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3 max-sm:flex-col">
            <a href={SIGNUP_URL} className={cn(buttonClass('inverse', 'lg'), 'max-sm:w-full')}>
              Start a trip
              <ArrowRight aria-hidden />
            </a>
            <a
              href={APP_URL}
              className={cn(
                buttonClass('ghost', 'lg'),
                'border-current/30 text-primary-foreground hover:bg-black/10 max-sm:w-full',
              )}
            >
              Sign in
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Open the app', href: APP_URL },
      { label: 'Create an account', href: SIGNUP_URL },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Code',
    links: Object.values(REPOS).map((r) => ({ label: r.name, href: r.url })),
  },
  {
    title: 'Made by',
    links: [
      { label: AUTHOR.name, href: AUTHOR.portfolio },
      { label: 'GitHub', href: AUTHOR.github },
      { label: 'LinkedIn', href: AUTHOR.linkedin },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Split group trip expenses in one shared sheet, and settle up in a few payments.
          </p>
        </div>
        {COLUMNS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-sm font-semibold">{c.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
    </footer>
  )
}
