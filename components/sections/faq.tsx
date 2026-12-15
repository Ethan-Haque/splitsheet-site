import { Plus } from 'lucide-react'
import { Container, SectionHeading } from '@/components/ui/primitives'
import { CURRENCY_COUNT, LICENSE, REPOS } from '@/lib/site'

const link = 'font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary'

const QUESTIONS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Does everyone need an account?',
    a: 'No. Add people by name and start logging expenses for them straight away. When someone signs up, they claim their spot from an invite link and see everything already logged against them.',
  },
  {
    q: 'What if we pay in different currencies?',
    a: `Pick the trip’s currency once. An expense paid in any of ${CURRENCY_COUNT} currencies is converted at the European Central Bank’s reference rate for that day, or a rate you type in, and the row keeps what was actually paid.`,
  },
  {
    q: 'Does it work without signal?',
    a: 'Yes. Trips you’ve opened load offline, and expenses you add without a connection sync as soon as you’re back online.',
  },
  {
    q: 'What happens to the leftover cents?',
    a: 'Every split adds up to the exact total. When a bill doesn’t divide evenly, the spare cents go to whoever was closest to the next cent, the same way on every device, so the group’s balances always come out to zero.',
  },
  {
    q: 'Can I get my data out?',
    a: 'Any time. Download a trip’s full ledger or its settle-up plan as a CSV file.',
  },
  {
    q: 'Is it open source?',
    a: (
      <>
        Yes, under the {LICENSE} license. The{' '}
        <a href={REPOS.web.url} className={link}>
          app
        </a>
        , the{' '}
        <a href={REPOS.api.url} className={link}>
          API
        </a>
        , and{' '}
        <a href={REPOS.site.url} className={link}>
          this page
        </a>{' '}
        are all on GitHub.
      </>
    ),
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border bg-muted/50 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Questions, answered." titleId="faq-title" align="left" />
        </div>

        {/* Native <details>: opens without JavaScript and is searchable with find-in-page. */}
        <div className="divide-y divide-border rounded-2xl border border-border bg-card lg:col-span-8" data-reveal>
          {QUESTIONS.map(({ q, a }) => (
            <details key={q} className="group px-5 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-left font-semibold outline-none focus-visible:text-primary">
                <span className="flex-1">{q}</span>
                <Plus className="faq-icon size-5 shrink-0 text-muted-foreground transition-transform duration-200" aria-hidden />
              </summary>
              <p className="-mt-1 pb-5 leading-relaxed text-pretty text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
