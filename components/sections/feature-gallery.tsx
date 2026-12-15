import Image from 'next/image'
import { BrowserFrame, Container, LedgerRow, SectionHead } from '@/components/ui/primitives'

const FEATURES = [
  {
    title: 'Every trip at a glance',
    body: 'Your net position across all trips, filtered by upcoming, active, or settled.',
  },
  {
    title: 'Budgets with a pace read',
    body: 'An overall target and per-category caps, measured against the trip dates: on track, ahead of pace, or over.',
  },
  {
    title: 'Receipt photos',
    body: 'Attach a photo to any row. A thumbnail sits in the ledger; click for the full-size lightbox.',
  },
  {
    title: 'Insights',
    body: 'Spending by category and paid-versus-share per person, from the same numbers as the balances.',
  },
  {
    title: 'CSV export',
    body: 'Download the ledger or the settle-up plan as a CSV.',
  },
]

export function FeatureGallery() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-t border-foreground/15 py-20 sm:py-28">
      <Container>
        <SectionHead n={4} label="Features" title="Also in the book." titleId="features-title" />

        {/* An index, not a grid of tiles: the features read down a ruled list
            beside the dashboard they live on. */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
          <figure className="lg:sticky lg:top-24 lg:col-span-6 lg:col-start-3 lg:self-start" data-reveal>
            <BrowserFrame url="trip.ethanhaque.ca">
              <Image
                src="/screenshots/dashboard.webp"
                width={1600}
                height={1000}
                alt="The trips dashboard in light mode: what you are owed and owe across every trip, trip cards for Amalfi Coast and Kyoto in Spring, a friends panel, and recent activity."
                className="h-auto w-full"
              />
            </BrowserFrame>
            <figcaption className="mt-3 flex gap-3 font-mono text-xs leading-relaxed text-muted-foreground">
              <span className="text-primary" aria-hidden>
                Fig. 3
              </span>
              The trips dashboard.
            </figcaption>
          </figure>

          <ol className="border-b border-border lg:col-span-4">
            {FEATURES.map((f, i) => (
              <LedgerRow key={f.title} n={i + 1} title={f.title}>
                {f.body}
              </LedgerRow>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
